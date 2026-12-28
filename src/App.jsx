import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ABOUT_CONTENT,
  COLLECTION_ITEMS,
  CONSULTATION_FORMATS,
  FILTER_CATEGORIES,
  FOOTER_COLUMNS,
  NAV_MENUS,
  OCCASION_OPTIONS,
  STORE_INFO,
  filterCollection,
  getWhatsAppUrl,
} from './data.js';

import aboutVideo from './assets/about-video.mp4';
import arrowAppointmentSvg from './assets/arrow-appointment.svg';
import arrowBagSvg from './assets/arrow-bag.svg';
import arrowExploreSvg from './assets/arrow-explore.svg';
import arrowSubscribeSvg from './assets/arrow-subscribe.svg';
import arrowWorldSvg from './assets/arrow-world.svg';
import heroCoutureVideo from './assets/hero-couture.mp4';
import iconBagSvg from './assets/icon-bag.svg';
import pearlsBrandLogo from './assets/pearls-brand-logo.jpg';
import pearlsLocationVideo from './assets/pearls-location.mp4';

const INITIAL_CONSULTATION = {
  name: '',
  email: '',
  phone: '',
  occasion: '',
  date: '',
  time: '',
  format: '',
};

const TIME_SLOTS = [
  '11:00 AM – 12:30 PM',
  '12:30 PM – 02:00 PM',
  '02:30 PM – 04:00 PM',
  '04:00 PM – 06:00 PM',
  '06:00 PM – 08:00 PM',
];

const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'Bespoke'];
const HERO_VIDEO_START_SEC = 1.4;
const HERO_VIDEO_LOOP_END_SEC = 36.4;

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=G34+Pearls+Ambrosia+Business+Hub+Canal+Road+Vesu+Surat&t=&z=16&ie=UTF8&iwloc=&output=embed';

function parsePrice(priceStr) {
  const num = Number(String(priceStr).replace(/[^\d]/g, ''));
  return Number.isNaN(num) ? 0 : num;
}

function formatInr(amount) {
  return `₹ ${amount.toLocaleString('en-IN')}`;
}

function WhatsAppIcon({ size = 19 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.615 4.651 1.781 6.673L2.667 29.333l6.827-1.787A13.28 13.28 0 0 0 16.002 29.333c7.362 0 13.331-5.973 13.331-13.333S23.364 2.667 16.002 2.667zm0 24.442a11.06 11.06 0 0 1-5.641-1.547l-.405-.24-4.051 1.06 1.081-3.947-.264-.42A11.045 11.045 0 0 1 4.89 16c0-6.135 4.977-11.112 11.112-11.112 6.136 0 11.111 4.977 11.111 11.112 0 6.136-4.975 11.109-11.111 11.109zm6.093-8.32c-.334-.167-1.976-.975-2.282-1.087-.306-.111-.529-.167-.752.167-.223.334-.863 1.087-1.058 1.31-.195.223-.39.251-.724.084-.334-.167-1.41-.52-2.685-1.657-.992-.885-1.662-1.978-1.857-2.312-.195-.334-.021-.515.146-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.111-.223.056-.418-.028-.585-.084-.167-.752-1.811-1.031-2.48-.271-.651-.547-.563-.752-.573-.195-.01-.418-.012-.641-.012-.223 0-.585.084-.891.418-.306.334-1.169 1.143-1.169 2.787 0 1.644 1.197 3.232 1.364 3.455.167.223 2.356 3.597 5.708 5.044.797.344 1.42.55 1.906.704.801.255 1.53.219 2.106.133.643-.096 1.976-.808 2.255-1.588.279-.78.279-1.449.195-1.588-.083-.14-.306-.223-.64-.39z" />
    </svg>
  );
}

/* Storefront + Pin Icon matching user's reference */
function StorefrontPinIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 9l1.5-4h9L15 9" />
      <path d="M3 9a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" />
      <path d="M4 11v9h10v-5" />
      <rect x="6" y="13" width="3" height="3" />
      <path d="M18 11c0 3.2-3 6-3 6s-3-2.8-3-6a3 3 0 1 1 6 0z" />
      <circle cx="15" cy="11" r="1" />
    </svg>
  );
}

/* 3D World / Globe Icon for Google Maps */
function World3DIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id="world3dGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#7ed6ff" />
          <stop offset="55%" stopColor="#2b7de9" />
          <stop offset="100%" stopColor="#123a78" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="9.5" fill="url(#world3dGrad)" />
      <ellipse
        cx="12"
        cy="12"
        rx="4.2"
        ry="9.5"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1"
      />
      <path
        d="M3.2 9h17.6M3.2 15h17.6"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M17.5 3.5c2 0 3.5 1.5 3.5 3.5 0 2.6-3.5 6-3.5 6S14 9.6 14 7c0-2 1.5-3.5 3.5-3.5z"
        fill="#EA4335"
        stroke="#ffffff"
        strokeWidth="0.8"
      />
      <circle cx="17.5" cy="7" r="1.2" fill="#ffffff" />
    </svg>
  );
}

const PIXEL_DIGITS = {
  '3': [
    '0111110',
    '1100011',
    '0000011',
    '0011110',
    '0000011',
    '1100011',
    '0111110',
  ],
  '2': [
    '0111110',
    '1100011',
    '0000011',
    '0011110',
    '0110000',
    '1100000',
    '1111111',
  ],
  '1': [
    '0011100',
    '0111100',
    '0001100',
    '0001100',
    '0001100',
    '0001100',
    '0111111',
  ],
};

function PixelCountdownSection() {
  const [scattered, setScattered] = useState({});

  return (
    <section className="pixel-countdown-section" aria-label="Couture Countdown">
      {['3', '2', '1'].map((digit) => (
        <div
          key={digit}
          className={`pixel-digit-wrap scroll-reveal reveal-pop-up ${
            scattered[digit] ? 'is-scattered' : ''
          }`}
          onMouseEnter={() =>
            setScattered((prev) => ({ ...prev, [digit]: true }))
          }
          onMouseLeave={() =>
            setScattered((prev) => ({ ...prev, [digit]: false }))
          }
        >
          <div className="pixel-digit-grid" aria-label={digit}>
            {PIXEL_DIGITS[digit].map((row, rIdx) =>
              row.split('').map((cell, cIdx) => {
                const dx = ((cIdx - 3) * 42 + ((rIdx % 2) ? 18 : -18));
                const dy = ((rIdx - 3) * 38 + ((cIdx % 2) ? -16 : 16));
                return (
                  <span
                    key={`${rIdx}-${cIdx}`}
                    className={`pixel-block ${cell === '1' ? 'is-filled' : 'is-empty'}`}
                    style={{
                      '--dx': `${dx}px`,
                      '--dy': `${dy}px`,
                    }}
                  />
                );
              })
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

function AboutDesignerSection() {
  return (
    <section id="about" className="about-designer-section">
      <div className="about-designer-header">
        <div className="about-designer-intro-col scroll-reveal reveal-slide-left">
          <p className="eyebrow-dark">PEARLS BY - MILI MEHTA</p>
          <h2 className="about-designer-title">{ABOUT_CONTENT.title}</h2>
          <p className="about-designer-subtitle">{ABOUT_CONTENT.subtitle}</p>

          <div className="about-paragraphs">
            {ABOUT_CONTENT.intro.map((para, idx) => (
              <p key={idx} className="about-paragraph">
                {para}
              </p>
            ))}
          </div>

          <div className="about-video-card">
            <video
              src={aboutVideo}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="about-video-player"
            />
          </div>
        </div>

        <div className="about-owner-card scroll-reveal reveal-pop-up">
          <div className="about-owner-photo-wrap">
            <img
              src={STORE_INFO.ownerImage}
              alt="Mili Mehta — Founder & Fashion Designer, Pearls"
              className="about-owner-photo"
            />
          </div>
          <div className="about-owner-caption">
            <p className="about-owner-name">Mili Mehta</p>
            <p className="about-owner-role">
              Founder &amp; Creative Director · Pearls, Surat
            </p>
          </div>
        </div>
      </div>

      <div className="about-pillars-grid">
        <article className="about-pillar-card">
          <h3 className="about-pillar-heading">
            {ABOUT_CONTENT.philosophy.heading}
          </h3>
          {ABOUT_CONTENT.philosophy.paragraphs.map((p, idx) => (
            <p key={idx} className="about-pillar-text">
              {p}
            </p>
          ))}
        </article>

        <article className="about-pillar-card">
          <h3 className="about-pillar-heading">
            {ABOUT_CONTENT.collections.heading}
          </h3>
          <p className="about-pillar-text">{ABOUT_CONTENT.collections.intro}</p>
          <ul className="about-collections-list">
            {ABOUT_CONTENT.collections.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="about-pillar-text">{ABOUT_CONTENT.collections.outro}</p>
        </article>

        <article className="about-pillar-card">
          <h3 className="about-pillar-heading">{ABOUT_CONTENT.craft.heading}</h3>
          {ABOUT_CONTENT.craft.paragraphs.map((p, idx) => (
            <p key={idx} className="about-pillar-text">
              {p}
            </p>
          ))}
        </article>

        <article className="about-pillar-card">
          <h3 className="about-pillar-heading">
            {ABOUT_CONTENT.vision.heading}
          </h3>
          {ABOUT_CONTENT.vision.paragraphs.map((p, idx) => (
            <p key={idx} className="about-pillar-text">
              {p}
            </p>
          ))}
        </article>
      </div>

      <div className="about-signature-band">
        <p className="about-signature-title">{ABOUT_CONTENT.signatureTitle}</p>
        <p className="about-signature-tagline">
          {ABOUT_CONTENT.signatureTagline}
        </p>
      </div>
    </section>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    if (window.location.hash === '#consultation') return 'consultation';
    if (window.location.hash === '#find-store') return 'find-store';
    return 'home';
  });
  const [activeNavSection, setActiveNavSection] = useState(() =>
    window.location.hash === '#find-store' ? 'find-store' : null
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredMenuKey, setHoveredMenuKey] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('M');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentAddedId, setRecentAddedId] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const [consultationForm, setConsultationForm] = useState(INITIAL_CONSULTATION);
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);

  const bgVideoRef = useRef(null);
  const cardVideoRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.scroll-reveal');
    if (!elements.length) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activePage, selectedCategory, selectedSubcategory, wishlistOnly]);

  useEffect(() => {
    const syncPageFromHash = () => {
      if (window.location.hash === '#consultation') {
        setActivePage('consultation');
      } else if (window.location.hash === '#find-store') {
        setActivePage('find-store');
        setActiveNavSection('find-store');
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', syncPageFromHash);
    return () => window.removeEventListener('hashchange', syncPageFromHash);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (quickViewProduct) {
          setQuickViewProduct(null);
        } else if (isCartOpen) {
          setIsCartOpen(false);
        } else if (activePage === 'consultation') {
          navigateHome();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage, quickViewProduct, isCartOpen]);

  const handleVideoLoaded = (videoEl) => {
    if (!videoEl) return;
    if (videoEl.currentTime < HERO_VIDEO_START_SEC) {
      videoEl.currentTime = HERO_VIDEO_START_SEC;
    }
  };

  const handleVideoTimeGuard = (videoEl) => {
    if (!videoEl) return;
    if (
      videoEl.currentTime < HERO_VIDEO_START_SEC ||
      videoEl.currentTime >= HERO_VIDEO_LOOP_END_SEC
    ) {
      videoEl.currentTime = HERO_VIDEO_START_SEC;
      videoEl.play().catch(() => {});
    }
  };

  const navigateHome = (scrollTargetId = null) => {
    setHoveredMenuKey(null);
    window.history.replaceState(null, '', window.location.pathname);
    setActivePage('home');
    setActiveNavSection(scrollTargetId === 'about' ? 'about' : null);
    if (scrollTargetId) {
      setTimeout(() => {
        document
          .getElementById(scrollTargetId)
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openFindStorePage = (e) => {
    e?.currentTarget?.blur?.();
    setHoveredMenuKey(null);
    setActiveNavSection('find-store');
    window.history.replaceState(null, '', '#find-store');
    setActivePage('find-store');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAboutSection = (e) => {
    e?.currentTarget?.blur?.();
    setHoveredMenuKey(null);
    setActiveNavSection('about');
    if (activePage === 'find-store') {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateHome('about');
    }
  };

  const openConsultationPage = () => {
    setHoveredMenuKey(null);
    window.history.replaceState(null, '', '#consultation');
    setActivePage('consultation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(
    () =>
      filterCollection(
        COLLECTION_ITEMS,
        selectedCategory,
        selectedSubcategory,
        searchQuery,
        wishlistOnly,
        wishlistIds
      ),
    [selectedCategory, selectedSubcategory, searchQuery, wishlistOnly, wishlistIds]
  );

  const totalBagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + parsePrice(item.price) * item.quantity,
        0
      ),
    [cartItems]
  );

  const activeHoverMenu = hoveredMenuKey ? NAV_MENUS[hoveredMenuKey] : null;

  const handleSelectCollection = (category, subcategory = 'All', e = null) => {
    e?.currentTarget?.blur?.();
    setWishlistOnly(false);
    setSelectedCategory(category);
    setSelectedSubcategory(subcategory);
    setActiveNavSection(category === 'All' ? null : category);
    setHoveredMenuKey(null);
    if (activePage !== 'home') {
      navigateHome('new-arrivals');
    } else {
      document
        .getElementById('new-arrivals')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleWishlistItem = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleOpenFavorites = () => {
    setHoveredMenuKey(null);
    setWishlistOnly((prev) => !prev);
    if (activePage !== 'home') {
      navigateHome('new-arrivals');
    } else {
      document
        .getElementById('new-arrivals')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product, sizeLabel = null) => {
    const itemKey = sizeLabel ? `${product.id}-${sizeLabel}` : product.id;
    const displayName = sizeLabel ? `${product.name} (${sizeLabel})` : product.name;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === itemKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, cartKey: itemKey, name: displayName, quantity: 1 }];
    });
    setRecentAddedId(product.id);
    setTimeout(() => {
      setRecentAddedId((curr) => (curr === product.id ? null : curr));
    }, 1800);
  };

  const handleUpdateCartQty = (cartKey, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setWishlistOnly(false);
    setHoveredMenuKey(null);
    if (activePage !== 'home') {
      navigateHome('new-arrivals');
    } else {
      document
        .getElementById('new-arrivals')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleConsultationChange = (field) => (event) => {
    setConsultationForm((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const buildAppointmentWhatsAppUrl = () => {
    const msg =
      `Hello! New Appointment Request for *Pearls – By Mili Mehta* ✨\n\n` +
      `• *Name:* ${consultationForm.name}\n` +
      `• *Customer Phone:* ${consultationForm.phone}\n` +
      `• *Email:* ${consultationForm.email}\n` +
      `• *Occasion:* ${consultationForm.occasion}\n` +
      `• *Preferred Date:* ${consultationForm.date}\n` +
      `• *Preferred Time:* ${consultationForm.time}\n` +
      `• *Consultation Format:* ${consultationForm.format}`;
    return getWhatsAppUrl(msg);
  };

  const handleConsultationSubmit = (event) => {
    event.preventDefault();
    setConsultationSubmitted(true);
    window.open(buildAppointmentWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  };

  const handleCardTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  };

  const handleCardTiltReset = (e) => {
    e.currentTarget.style.transform = '';
  };

  const defaultWhatsAppHref = getWhatsAppUrl();
  const cartWhatsAppHref = useMemo(() => {
    if (cartItems.length === 0) return defaultWhatsAppHref;
    const summary = cartItems
      .map((item) => `• ${item.name} (Qty: ${item.quantity}) — ${item.price}`)
      .join('\n');
    return getWhatsAppUrl(
      `${STORE_INFO.whatsappMessage}\n\nSelected pieces from my bag:\n${summary}`
    );
  }, [cartItems, defaultWhatsAppHref]);

  const navbarStateClass = [
    'navbar-wrapper',
    activeHoverMenu ? 'has-open-menu' : '',
    isScrolled || activePage === 'find-store' ? 'is-solid' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const renderConcaveNavbar = () => (
    <div
      className={navbarStateClass}
      onMouseLeave={() => setHoveredMenuKey(null)}
    >
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <header className="floating-navbar">
        <div className="nav-left-group">
          <button
            type="button"
            aria-label="Pearls Fashion Home"
            className="nav-brand-logo"
            onClick={(e) => {
              e.currentTarget.blur();
              navigateHome();
            }}
          >
            <img
              src={pearlsBrandLogo}
              alt="Pearls – By Mili Mehta"
              className="nav-logo-img"
            />
          </button>

          <nav aria-label="Main categories" className="nav-primary-links">
            {['Womens', 'Mens', 'Kids'].map((menuKey) => {
              const isOpen = hoveredMenuKey === menuKey;
              const isSelected = activeNavSection === menuKey;
              return (
                <button
                  key={menuKey}
                  type="button"
                  className={`nav-menu-trigger ${
                    isOpen || isSelected ? 'is-active' : ''
                  }`}
                  onMouseEnter={() => setHoveredMenuKey(menuKey)}
                  onClick={(e) => handleSelectCollection(menuKey, 'All', e)}
                >
                  {menuKey}
                </button>
              );
            })}

            <button
              type="button"
              className={`nav-menu-trigger nav-store-trigger ${
                activeNavSection === 'find-store' ? 'is-active' : ''
              }`}
              onMouseEnter={() => setHoveredMenuKey(null)}
              onClick={openFindStorePage}
            >
              <StorefrontPinIcon size={24} />
              <span>Find Store</span>
            </button>

            <button
              type="button"
              className={`nav-menu-trigger ${
                activeNavSection === 'about' ? 'is-active' : ''
              }`}
              onMouseEnter={() => setHoveredMenuKey(null)}
              onClick={openAboutSection}
            >
              About
            </button>
          </nav>
        </div>

        <form onSubmit={handleSearchSubmit} className="nav-pill-search">
          <input
            type="search"
            className="nav-pill-search-input"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setWishlistOnly(false);
            }}
            placeholder="Search outfits, zardozi, sarees..."
            aria-label="Search outfits and collections"
          />
          <button
            type="submit"
            aria-label="Search"
            className="nav-pill-search-btn"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>

        <div className="nav-right-actions">
          <a
            href={defaultWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="nav-icon-action nav-whatsapp-top"
            title="WhatsApp Concierge"
          >
            <WhatsAppIcon size={19} />
          </a>

          <button
            type="button"
            aria-label={`Favorites, ${wishlistIds.length} saved`}
            className={`nav-icon-action ${wishlistOnly ? 'is-active' : ''}`}
            onClick={handleOpenFavorites}
            title="Favorites"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill={wishlistOnly ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
            </svg>
            {wishlistIds.length > 0 && (
              <span className="nav-count-badge">{wishlistIds.length}</span>
            )}
          </button>

          <button
            type="button"
            aria-label={`Shopping cart, ${totalBagCount} items`}
            className="nav-icon-action"
            onClick={() => setIsCartOpen(true)}
            title="Shopping Cart"
          >
            <img src={iconBagSvg} alt="" width="18" height="18" />
            {totalBagCount > 0 && (
              <span className="nav-count-badge">{totalBagCount}</span>
            )}
          </button>

          <button
            type="button"
            aria-label="Book Private Appointment"
            className="nav-icon-action"
            onClick={openConsultationPage}
            title="Book Private Consultation"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
        </div>
      </header>

      {/* Clean Focused Hover Dropdown */}
      {activeHoverMenu && (
        <div
          className="mega-menu-panel"
          role="region"
          aria-label={`${activeHoverMenu.label} menu`}
        >
          <div className="mega-menu-columns">
            <p className="mega-menu-tagline">{activeHoverMenu.tagline}</p>

            <div className="mega-group">
              {activeHoverMenu.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  className="mega-option-btn"
                  onClick={(e) =>
                    handleSelectCollection(
                      activeHoverMenu.id,
                      opt.subcategory,
                      e
                    )
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="mega-menu-footer-cta"
              onClick={(e) =>
                handleSelectCollection(activeHoverMenu.id, 'All', e)
              }
            >
              <span>VIEW ALL {activeHoverMenu.label.toUpperCase()}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="mega-images-grid">
            {activeHoverMenu.featured.map((card) => (
              <button
                key={card.id}
                type="button"
                className="mega-image-card"
                onClick={(e) =>
                  handleSelectCollection(
                    activeHoverMenu.id,
                    card.subcategory,
                    e
                  )
                }
              >
                <div className="mega-image-box">
                  <img
                    src={card.image}
                    alt={card.title}
                    style={
                      card.cropPosition
                        ? { objectPosition: card.cropPosition }
                        : undefined
                    }
                  />
                </div>
                <p className="mega-image-title">{card.title}</p>
                <p className="mega-image-sub">{card.subtitle}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderFooterAndFloatingWhatsApp = () => (
    <>
      <footer id="footer" className="site-footer">
        <div className="footer-top">
          <div>
            <img
              src={pearlsBrandLogo}
              alt="Pearls – By Mili Mehta"
              className="footer-logo"
            />
            <div className="footer-tagline">
              <p>Pearls – By Mili Mehta</p>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-address"
              >
                <World3DIcon size={17} />
                <span>{STORE_INFO.address}</span>
              </a>
            </div>
            <a
              href={defaultWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-whatsapp-btn"
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp {STORE_INFO.whatsappDisplay}</span>
            </a>
          </div>

          <div className="footer-links-grid">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="footer-column">
                <p className="footer-col-heading">{column.heading}</p>
                {column.links.map((link) => {
                  if (link.filter) {
                    return (
                      <button
                        key={link.label}
                        type="button"
                        onClick={(e) =>
                          handleSelectCollection(link.filter, 'All', e)
                        }
                        className="footer-link"
                      >
                        {link.label}
                      </button>
                    );
                  }
                  if (link.href === '#consultation') {
                    return (
                      <button
                        key={link.label}
                        type="button"
                        onClick={openConsultationPage}
                        className="footer-link"
                      >
                        {link.label}
                      </button>
                    );
                  }
                  if (link.href === '#find-store') {
                    return (
                      <button
                        key={link.label}
                        type="button"
                        onClick={openFindStorePage}
                        className="footer-link"
                      >
                        {link.label}
                      </button>
                    );
                  }
                  if (link.href === '#whatsapp') {
                    return (
                      <a
                        key={link.label}
                        href={defaultWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link"
                      >
                        {link.label}
                      </a>
                    );
                  }
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => {
                        if (activePage !== 'home' && link.href.startsWith('#')) {
                          e.preventDefault();
                          navigateHome(link.href.slice(1));
                        }
                      }}
                      className="footer-link"
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            ))}
          </div>

          <div>
            <p className="newsletter-heading">THE PEARLS LETTER</p>
            <p className="newsletter-copy">
              Stories of craftsmanship, new collections and private invitations
              from our Surat boutique.
            </p>

            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                className="newsletter-input"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder={
                  subscribed
                    ? 'Thank you for subscribing'
                    : 'Your email address'
                }
                aria-label="Email address"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="newsletter-submit"
              >
                <img src={arrowSubscribeSvg} alt="" width="17" height="17" />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 PEARLS – BY MILI MEHTA · VESU, SURAT</p>
          <p>DESIGNED WITH INDIVIDUALITY · DEFINED BY CRAFTSMANSHIP</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Bottom Right) */}
      <a
        href={defaultWhatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pearls – By Mili Mehta on WhatsApp"
        className="floating-whatsapp-fab"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={26} />
      </a>
    </>
  );

  const renderQuickViewModal = () =>
    quickViewProduct ? (
      <div
        className="quickview-backdrop"
        role="presentation"
        onClick={() => setQuickViewProduct(null)}
      >
        <div
          className="quickview-modal"
          role="dialog"
          aria-label={quickViewProduct.name}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="quickview-close"
            aria-label="Close quick view"
            onClick={() => setQuickViewProduct(null)}
          >
            ×
          </button>

          <div className="quickview-media">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              style={
                quickViewProduct.cropPosition
                  ? { objectPosition: quickViewProduct.cropPosition }
                  : undefined
              }
            />
          </div>

          <div className="quickview-body">
            <p className="eyebrow-dark">{quickViewProduct.subtitle}</p>
            <h2 className="quickview-title">{quickViewProduct.name}</h2>
            <p className="quickview-price">{quickViewProduct.price}</p>
            <p className="quickview-desc">
              {quickViewProduct.craftDetails ||
                'Crafted at our Surat atelier with bespoke handwork and personalised tailoring.'}
            </p>

            <div className="quickview-sizes">
              <p className="quickview-size-label">SELECT SIZE / FIT</p>
              <div className="quickview-size-pills">
                {SIZE_OPTIONS.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`size-pill ${selectedSize === sz ? 'is-active' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="quickview-actions">
              <button
                type="button"
                className="quickview-add-btn"
                onClick={() => {
                  handleAddToCart(quickViewProduct, selectedSize);
                  setQuickViewProduct(null);
                  setIsCartOpen(true);
                }}
              >
                ADD TO CART ({selectedSize})
              </button>

              <a
                href={getWhatsAppUrl(
                  `${STORE_INFO.whatsappMessage}\n\nI would like to enquire about: ${quickViewProduct.name} (Size: ${selectedSize}) — ${quickViewProduct.price}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="quickview-wa-btn"
              >
                <WhatsAppIcon size={17} />
                <span>ENQUIRE ON WHATSAPP</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    ) : null;

  const renderCartDrawer = () =>
    isCartOpen ? (
      <div
        className="cart-drawer-backdrop"
        role="presentation"
        onClick={() => setIsCartOpen(false)}
      >
        <aside
          className="cart-drawer"
          aria-label="Shopping Cart"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="cart-drawer-header">
            <div>
              <p className="eyebrow-dark">YOUR SELECTION</p>
              <h2 className="cart-drawer-title">Shopping Cart ({totalBagCount})</h2>
            </div>
            <button
              type="button"
              className="cart-close-btn"
              aria-label="Close shopping cart"
              onClick={() => setIsCartOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="cart-drawer-body">
            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <p>Your shopping cart is currently empty.</p>
                <button
                  type="button"
                  className="pill-cta"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateHome('new-arrivals');
                  }}
                >
                  <span>EXPLORE COLLECTIONS</span>
                </button>
              </div>
            ) : (
              <ul className="cart-items-list">
                {cartItems.map((item) => (
                  <li key={item.cartKey} className="cart-item-row">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-thumb"
                    />
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-sub">{item.price}</p>
                      <div className="cart-qty-controls">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => handleUpdateCartQty(item.cartKey, -1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => handleUpdateCartQty(item.cartKey, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => handleRemoveFromCart(item.cartKey)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="cart-drawer-footer">
              <div className="cart-subtotal-row">
                <span>Estimated Total</span>
                <strong>{formatInr(cartSubtotal)}</strong>
              </div>
              <a
                href={cartWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="cart-whatsapp-cta"
              >
                <WhatsAppIcon size={17} />
                <span>ENQUIRE / ORDER ON WHATSAPP</span>
              </a>
              <button
                type="button"
                className="cart-consult-cta"
                onClick={() => {
                  setIsCartOpen(false);
                  openConsultationPage();
                }}
              >
                BOOK PRIVATE FITTING IN SURAT
              </button>
            </div>
          )}
        </aside>
      </div>
    ) : null;

  if (activePage === 'consultation') {
    return (
      <div className="consultation-page">
        <div className="consultation-arc" aria-hidden="true" />

        {/* Interactive Pixel Outfit Cutouts that spread on hover/touch */}
        <div className="consult-pixel-cutouts" aria-hidden="true">
          <div className="pixel-cutout-card cutout-1">
            <img src={COLLECTION_ITEMS[0].image} alt="" />
          </div>
          <div className="pixel-cutout-card cutout-2">
            <img src={COLLECTION_ITEMS[12].image} alt="" />
          </div>
          <div className="pixel-cutout-card cutout-3">
            <img src={COLLECTION_ITEMS[2].image} alt="" />
          </div>
          <div className="pixel-cutout-card cutout-4">
            <img src={COLLECTION_ITEMS[3].image} alt="" />
          </div>
        </div>

        <button
          type="button"
          className="consultation-close"
          aria-label="Close consultation page"
          onClick={() => navigateHome()}
        >
          ×
        </button>

        <div className="consultation-container">
          <div>
            <p className="consultation-eyebrow">
              PRIVATE COUTURE CONSULTATION
            </p>

            <h1 className="consultation-heading">
              <span>Find the</span>
              <span>piece</span>
              <span>made for</span>
              <span>you.</span>
            </h1>

            <p className="consultation-subcopy">
              Meet designer Mili Mehta and our stylists online or at our Surat
              atelier ({STORE_INFO.address}). We will guide you through
              silhouettes, colour, handwork and customisation.
            </p>
          </div>

          <div>
            {consultationSubmitted ? (
              <div className="consultation-confirmation">
                <h2 className="consultation-confirmation-title">
                  Appointment requested.
                </h2>
                <p className="consultation-confirmation-copy">
                  Thank you, {consultationForm.name || 'valued guest'}. Our
                  Surat boutique concierge has received your request
                  {consultationForm.occasion
                    ? ` for ${consultationForm.occasion}`
                    : ''}
                  {consultationForm.date ? ` on ${consultationForm.date}` : ''}
                  {consultationForm.format
                    ? ` (${consultationForm.format})`
                    : ''}
                  .
                </p>
                <div className="consultation-confirmation-actions">
                  <a
                    href={buildAppointmentWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-whatsapp-btn"
                    style={{ marginTop: 0 }}
                  >
                    <WhatsAppIcon size={16} />
                    <span>SEND ON WHATSAPP</span>
                  </a>
                  <button
                    type="button"
                    className="pill-cta pill-cta--dark"
                    style={{ marginTop: 0 }}
                    onClick={() => navigateHome()}
                  >
                    <span>RETURN TO BOUTIQUE</span>
                  </button>
                  <button
                    type="button"
                    className="pill-cta pill-cta--dark"
                    onClick={() => {
                      setConsultationForm(INITIAL_CONSULTATION);
                      setConsultationSubmitted(false);
                    }}
                  >
                    <span>BOOK ANOTHER</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleConsultationSubmit}
                className="consultation-form"
              >
                <div className="consultation-fields">
                  <div className="field-group">
                    <label htmlFor="consult-name" className="field-label">
                      YOUR NAME
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      required
                      className="field-control"
                      placeholder="Full name"
                      value={consultationForm.name}
                      onChange={handleConsultationChange('name')}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="consult-email" className="field-label">
                      EMAIL
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      required
                      className="field-control"
                      placeholder="you@example.com"
                      value={consultationForm.email}
                      onChange={handleConsultationChange('email')}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="consult-phone" className="field-label">
                      PHONE
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      required
                      className="field-control"
                      placeholder="+91"
                      value={consultationForm.phone}
                      onChange={handleConsultationChange('phone')}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="consult-occasion" className="field-label">
                      OCCASION
                    </label>
                    <select
                      id="consult-occasion"
                      required
                      className="field-control"
                      value={consultationForm.occasion}
                      onChange={handleConsultationChange('occasion')}
                    >
                      <option value="">Select an occasion</option>
                      {OCCASION_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="consult-date" className="field-label">
                      PREFERRED DATE
                    </label>
                    <input
                      id="consult-date"
                      type="date"
                      required
                      className="field-control"
                      value={consultationForm.date}
                      onChange={handleConsultationChange('date')}
                    />
                  </div>

                  <div className="field-group">
                    <label htmlFor="consult-time" className="field-label">
                      PREFERRED TIME ({STORE_INFO.hours})
                    </label>
                    <select
                      id="consult-time"
                      required
                      className="field-control"
                      value={consultationForm.time}
                      onChange={handleConsultationChange('time')}
                    >
                      <option value="">Select a time slot</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group">
                    <label htmlFor="consult-format" className="field-label">
                      CONSULTATION
                    </label>
                    <select
                      id="consult-format"
                      required
                      className="field-control"
                      value={consultationForm.format}
                      onChange={handleConsultationChange('format')}
                    >
                      <option value="">Choose a format</option>
                      {CONSULTATION_FORMATS.map((format) => (
                        <option key={format} value={format}>
                          {format}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" className="consultation-submit">
                  <span>REQUEST APPOINTMENT</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (activePage === 'find-store') {
    return (
      <div className="page-shell">
        <div className="app-container">
          {renderConcaveNavbar()}

          <main className="main-content">
            {/* Company-Style Store Hero */}
            <section className="find-store-hero">
              <div className="find-store-header">
                <p className="eyebrow-dark">PEARLS BOUTIQUE · SURAT</p>
                <h1 className="find-store-title">Visit Pearls in Surat.</h1>
                <p className="find-store-address">
                  <World3DIcon size={19} />
                  <span>{STORE_INFO.address}</span>
                </p>
              </div>

              {/* Single Wide Flagship Store Location Video */}
              <div className="store-video-single-wrap">
                <div className="store-video-wide-card">
                  <video
                    src={pearlsLocationVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    preload="auto"
                    className="store-video-wide-player"
                  />
                  <div className="store-video-caption">
                    <span>Pearls – By Mili Mehta · Store Location</span>
                    <span>G34 Pearls, Ambrosia Business Hub, Canal Road, Vesu, Surat</span>
                  </div>
                </div>
              </div>

              {/* Company Store Info + Google Maps Embed + Interactive 3D World */}
              <div className="store-info-grid">
                <div className="store-map-wrap">
                  <iframe
                    title="Pearls – By Mili Mehta Location on Google Maps"
                    src={GOOGLE_MAPS_EMBED_URL}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="store-map-iframe"
                  />
                </div>

                <div className="store-info-details">
                  <div className="store-3d-world-badge">
                    <div className="globe-3d-sphere" aria-hidden="true">
                      <div className="globe-3d-meridian" />
                      <div className="globe-3d-equator" />
                      <span className="globe-3d-pin" />
                    </div>
                    <div>
                      <p className="eyebrow-dark">3D STORE LOCATOR</p>
                      <p className="store-3d-coords">21.1418° N, 72.7709° E · SURAT</p>
                    </div>
                  </div>
                  <p className="eyebrow-dark">STORE LOCATION &amp; HOURS</p>
                  <h2 className="store-info-heading">
                    Pearls – By Mili Mehta
                  </h2>
                  <p className="store-info-line">
                    <World3DIcon size={17} />
                    <span>
                      <strong>Address:</strong> {STORE_INFO.address}
                    </span>
                  </p>
                  <p className="store-info-line">
                    <strong>Hours:</strong> {STORE_INFO.hours}
                  </p>
                  <p className="store-info-line">
                    <strong>Concierge:</strong> {STORE_INFO.whatsappDisplay}
                  </p>

                  <div className="find-store-actions">
                    <a
                      href={STORE_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-cta"
                    >
                      <World3DIcon size={16} />
                      <span>OPEN IN GOOGLE MAPS</span>
                    </a>
                    <a
                      href={defaultWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-whatsapp-btn"
                      style={{ marginTop: 0 }}
                    >
                      <WhatsAppIcon size={16} />
                      <span>WHATSAPP STORE</span>
                    </a>
                    <button
                      type="button"
                      className="pill-cta"
                      onClick={openConsultationPage}
                    >
                      <span>BOOK APPOINTMENT</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Scroll Down: About Designer Mili Mehta + Video + Owner's Photo */}
            <AboutDesignerSection />
          </main>

          {renderFooterAndFloatingWhatsApp()}
          {renderCartDrawer()}
          {renderQuickViewModal()}
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="app-container">
        {renderConcaveNavbar()}

        <main className="main-content">
          {/* Hero Section: Video-only background behind navbar + Logo Font "Pearls Fashion" */}
          <section className="hero-video-section">
            <video
              ref={bgVideoRef}
              className="hero-bg-video"
              src={heroCoutureVideo}
              autoPlay
              muted
              playsInline
              onLoadedMetadata={() => handleVideoLoaded(bgVideoRef.current)}
              onTimeUpdate={() => handleVideoTimeGuard(bgVideoRef.current)}
            />
            <div className="hero-video-scrim" aria-hidden="true" />

            <div className="hero-content-grid">
              <div className="hero-copy-col">
                <h1 className="hero-heading">Pearls Fashion</h1>

                <div className="hero-actions">
                  <a href="#new-arrivals" className="circle-cta">
                    <span className="circle-cta-label circle-cta-label--light">
                      EXPLORE OUR COLLECTION
                    </span>
                    <span className="circle-cta-icon circle-cta-icon--light">
                      <img src={arrowExploreSvg} alt="" width="15" height="15" />
                    </span>
                  </a>

                  <button
                    type="button"
                    className="pill-cta pill-cta--dark"
                    style={{ marginTop: 0 }}
                    onClick={openConsultationPage}
                  >
                    <span>BOOK AN APPOINTMENT</span>
                    <img
                      src={arrowAppointmentSvg}
                      alt=""
                      width="15"
                      height="15"
                    />
                  </button>
                </div>
              </div>

              {/* 3D Floating Video Spotlight Widget — "Pearls Edition" */}
              <div className="hero-3d-video-stage">
                <div className="hero-3d-orbit-ring" aria-hidden="true" />
                <div
                  className="hero-3d-orbit-ring hero-3d-orbit-ring--inner"
                  aria-hidden="true"
                />

                <div className="hero-3d-video-card">
                  <video
                    ref={cardVideoRef}
                    className="hero-3d-video-player"
                    src={heroCoutureVideo}
                    autoPlay
                    muted
                    playsInline
                    onLoadedMetadata={() =>
                      handleVideoLoaded(cardVideoRef.current)
                    }
                    onTimeUpdate={() =>
                      handleVideoTimeGuard(cardVideoRef.current)
                    }
                  />
                  <div className="hero-3d-video-overlay" aria-hidden="true" />
                  <div className="hero-3d-video-caption">
                    <p className="hero-3d-video-title">Pearls Edition</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="scroll-indicator">
              <span className="scroll-indicator-text">SCROLL TO EXPLORE</span>
              <span className="scroll-indicator-line" aria-hidden="true" />
            </div>
          </section>

          {/* Luxury Editorial Marquee */}
          <div className="editorial-marquee" aria-hidden="true">
            <div className="editorial-marquee-track">
              <span>PEARLS BY - MILI MEHTA</span>
              <span>✦</span>
              <span>BRIDAL COUTURE</span>
              <span>✦</span>
              <span>ZARDOZI HANDWORK</span>
              <span>✦</span>
              <span>VESU, SURAT</span>
              <span>✦</span>
              <span>BESPOKE TAILORING</span>
              <span>✦</span>
              <span>MUKESH &amp; EMBROIDERY</span>
              <span>✦</span>
              <span>PEARLS BY - MILI MEHTA</span>
              <span>✦</span>
              <span>BRIDAL COUTURE</span>
              <span>✦</span>
              <span>ZARDOZI HANDWORK</span>
              <span>✦</span>
              <span>VESU, SURAT</span>
              <span>✦</span>
            </div>
          </div>

          {/* Luxury Fashion Designer Editorial Gallery */}
          <section className="luxury-showcase-section">
            <div className="luxury-showcase-header scroll-reveal reveal-slide-left">
              <p className="eyebrow-dark">PEARLS — BY MILI MEHTA</p>
              <h2 className="luxury-showcase-heading">
                Personalised Couture &amp; Handcrafted Luxury
              </h2>
            </div>

            <div className="luxury-gallery-grid scroll-reveal reveal-pop-up">
              {STORE_INFO.luxuryGallery.map((item) => (
                <a
                  key={item.id}
                  href="#new-arrivals"
                  className="luxury-gallery-card"
                  onMouseMove={handleCardTilt}
                  onMouseLeave={handleCardTiltReset}
                >
                  <div className="luxury-gallery-img-wrap">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <p className="luxury-gallery-title">{item.title}</p>
                  <p className="luxury-gallery-sub">{item.subtitle}</p>
                </a>
              ))}
            </div>
          </section>

          {/* Collection Section: Womens, Mens, Kids, Favorites & Add to Cart */}
          <section id="new-arrivals" className="arrivals-section">
            <div className="arrivals-header">
              <div>
                <p className="eyebrow-dark">CURATED FOR EVERY OCCASION</p>
                <h2 className="arrivals-heading">
                  <span>
                    {wishlistOnly
                      ? 'Saved '
                      : selectedCategory === 'All'
                      ? 'Signature '
                      : `${selectedCategory} `}
                  </span>
                  <span className="muted-line">
                    {wishlistOnly ? 'favorites' : 'collections'}
                  </span>
                </h2>
                {selectedSubcategory !== 'All' && !wishlistOnly && (
                  <p className="arrivals-active-note">
                    Showing: {selectedSubcategory} ·{' '}
                    <button
                      type="button"
                      onClick={() => setSelectedSubcategory('All')}
                      style={{ textDecoration: 'underline', cursor: 'pointer' }}
                    >
                      Show all {selectedCategory}
                    </button>
                  </p>
                )}
              </div>

              <div className="filter-pills">
                {FILTER_CATEGORIES.map((category) => {
                  const isActive =
                    !wishlistOnly && selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={(e) =>
                        handleSelectCollection(category, 'All', e)
                      }
                      className={`filter-pill ${isActive ? 'is-active' : ''}`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="empty-state-box">
                <p style={{ fontSize: 20, fontWeight: 300 }}>
                  {wishlistOnly
                    ? 'Your favorites list is currently empty.'
                    : 'No matching couture pieces found.'}
                </p>
                <button
                  type="button"
                  className="pill-cta"
                  onClick={() => {
                    setWishlistOnly(false);
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setSelectedSubcategory('All');
                  }}
                >
                  <span>EXPLORE ALL COUTURE</span>
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => {
                  const isWished = wishlistIds.includes(product.id);
                  return (
                    <article
                      key={product.id}
                      className="product-card"
                      onMouseMove={handleCardTilt}
                      onMouseLeave={handleCardTiltReset}
                    >
                      <div
                        className="product-media"
                        onClick={() => setQuickViewProduct(product)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            setQuickViewProduct(product);
                          }
                        }}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="product-image"
                          style={
                            product.cropPosition
                              ? { objectPosition: product.cropPosition }
                              : undefined
                          }
                        />
                        <div className="pixel-scatter-grid" aria-hidden="true">
                          <span className="px-tile px-1" />
                          <span className="px-tile px-2" />
                          <span className="px-tile px-3" />
                          <span className="px-tile px-4" />
                          <span className="px-tile px-5" />
                          <span className="px-tile px-6" />
                        </div>
                        <div className="product-gradient" aria-hidden="true" />
                        <span className="product-index">{product.index}</span>

                        <button
                          type="button"
                          aria-label={
                            isWished
                              ? `Remove ${product.name} from favorites`
                              : `Add ${product.name} to favorites`
                          }
                          className={`product-wish-btn ${
                            isWished ? 'is-wished' : ''
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleWishlistItem(product.id);
                          }}
                          title={
                            isWished ? 'Saved to Favorites' : 'Add to Favorite'
                          }
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill={isWished ? 'currentColor' : 'none'}
                            stroke="currentColor"
                            strokeWidth="1.8"
                            aria-hidden="true"
                          >
                            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
                          </svg>
                        </button>

                        <button
                          type="button"
                          className="add-to-bag-btn"
                          aria-label={`Add ${product.name} to cart`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product);
                          }}
                        >
                          <span className="add-to-bag-text">
                            {recentAddedId === product.id
                              ? 'Added to Cart'
                              : 'Add to Cart'}
                          </span>
                          <span className="add-to-bag-arrow">
                            <img src={arrowBagSvg} alt="" width="9" height="7" />
                          </span>
                        </button>
                      </div>

                      <div className="product-meta">
                        <div>
                          <h3 className="product-title">{product.name}</h3>
                          <p className="product-subtitle">{product.subtitle}</p>
                        </div>
                        <span className="product-price">{product.price}</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Craftsmanship & Boutique Section (Surat) */}
          <section id="our-world" className="craft-section">
            <div className="craft-media scroll-reveal reveal-slide-left">
              <img
                src={STORE_INFO.boutiqueImage}
                alt="Pearls – By Mili Mehta Boutique in Vesu, Surat"
                className="craft-image"
              />
              <div className="craft-gradient" aria-hidden="true" />
              <p className="craft-location">
                AMBROSIA BUSINESS HUB · VESU, SURAT
              </p>
            </div>

            <div className="craft-content scroll-reveal reveal-pop-up">
              <p className="eyebrow-dark">THE CRAFT BEHIND EVERY CREATION</p>

              <h2 className="craft-heading">
                <span>Thoughtful design</span>
                <span className="muted-line">and handwork.</span>
              </h2>

              <p className="craft-copy">
                Our creations feature intricate handwork, embroidery, Mukesh
                work and refined machine embroidery — transforming fabrics into
                personalised outfits designed for your most memorable occasions.
              </p>

              <div className="craft-stat">
                <span className="craft-stat-number">10+</span>
                <div className="craft-stat-label">
                  <p>YEARS OF DESIGNING</p>
                  <p>BY MILI MEHTA · SURAT</p>
                </div>
              </div>

              <div className="pill-cta-wrap">
                <button
                  type="button"
                  className="pill-cta"
                  onClick={openFindStorePage}
                >
                  <span>FIND OUR SURAT STORE</span>
                  <img src={arrowWorldSvg} alt="" width="15" height="15" />
                </button>
              </div>
            </div>
          </section>

          {/* About Designer Section (Mili Mehta + Video + Owner's Photo) */}
          <AboutDesignerSection />

          {/* Private Experience Section (Logo on Right with Soft Blur) */}
          <section id="appointment" className="appointment-section">
            <div className="appointment-ring" aria-hidden="true" />

            <div className="pearl-orb pearl-orb--lg" aria-hidden="true" />
            <div className="pearl-orb pearl-orb--sm" aria-hidden="true" />
            <div className="pearl-orb pearl-orb--md" aria-hidden="true" />

            <div className="appointment-grid">
              <div className="appointment-content">
                <p className="eyebrow-light">A PRIVATE EXPERIENCE</p>

                <h2 className="appointment-heading">
                  <span>Let us create</span>
                  <span className="muted-line">your bespoke outfit.</span>
                </h2>

                <p className="appointment-subcopy">
                  Visit our boutique at {STORE_INFO.address} or connect online.
                </p>

                <button
                  type="button"
                  className="pill-cta pill-cta--dark"
                  onClick={openConsultationPage}
                >
                  <span>BOOK AN APPOINTMENT</span>
                  <img
                    src={arrowAppointmentSvg}
                    alt=""
                    width="15"
                    height="15"
                  />
                </button>
              </div>

              <div className="appointment-logo-right">
                <img
                  src={pearlsBrandLogo}
                  alt="Pearls – By Mili Mehta"
                  className="appointment-logo-img"
                />
              </div>
            </div>
          </section>
        </main>

        {renderFooterAndFloatingWhatsApp()}
        {renderCartDrawer()}
        {renderQuickViewModal()}
      </div>
    </div>
  );
}
