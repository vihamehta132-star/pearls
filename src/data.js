import anarkaliImg from './assets/anarkali.png';
import bridalChampagneImg from './assets/bridal-champagne-lehenga.jpg';
import coutureImg from './assets/couture-couture.png';
import heirloomImg from './assets/heirloom-couture.png';
import kidsBoysAchkanImg from './assets/kids-boys-achkan.jpg';
import kidsGirlsOrganzaImg from './assets/kids-girls-organza.jpg';
import kidsLehengaImg from './assets/kids-lehenga.jpg';
import kidsSherwaniImg from './assets/kids-sherwani.jpg';
import lehengaImg from './assets/lehenga.png';
import luxuryBoutiqueImg from './assets/luxury-boutique.jpg';
import luxuryBridalIvoryImg from './assets/luxury-bridal-ivory.jpg';
import luxuryBridalRedImg from './assets/luxury-bridal-red.jpg';
import luxuryCrimsonDuoImg from './assets/luxury-crimson-duo.jpg';
import luxuryHandworkVeilImg from './assets/luxury-handwork-veil.jpg';
import mensBandhgalaImg from './assets/mens-bandhgala.jpg';
import mensEmeraldSherwaniImg from './assets/mens-emerald-sherwani.jpg';
import mensIndoWesternImg from './assets/mens-indowestern.jpg';
import mensKurtaImg from './assets/mens-kurta.jpg';
import ownerMiliMehtaImg from './assets/owner-mili-mehta.jpg';
import pearlBridalImg from './assets/pearl-bridal.png';
import sareeImg from './assets/saree.png';
import sherwaniImg from './assets/sherwani.png';
import womensHandworkDressImg from './assets/womens-handwork-dress.jpg';

export const STORE_INFO = {
  brandName: 'Pearls – By Mili Mehta',
  shortName: 'Pearls Fashion',
  address: 'G34 Pearls, Ambrosia Business Hub, Canal Road, Vesu, Surat',
  city: 'Vesu, Surat',
  hours: 'Mon – Sat · 11:00 AM – 8:00 PM',
  whatsappNumber: '919099769885',
  whatsappDisplay: '+91 9099769885',
  whatsappMessage:
    "Hello! Welcome to **Pearls – By Mili Mehta** ✨\n\nThank you for reaching out to us!\n\nWe're delighted to assist you. Whether you're looking for a custom-designed outfit, bridal wear, occasion wear or exploring our latest collections, we're here to help.\n\nHow may we assist you today? 💗",
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=G34+Pearls+Ambrosia+Business+Hub+Canal+Road+Vesu+Surat',
  boutiqueImage: luxuryBoutiqueImg,
  ownerImage: ownerMiliMehtaImg,
  luxuryGallery: [
    {
      id: 'gallery-bridal-red',
      title: 'Crimson Zardozi Bridal Lehenga',
      subtitle: 'Zardozi & Handwork',
      image: luxuryBridalRedImg,
    },
    {
      id: 'gallery-bridal-ivory',
      title: 'Ivory Embroidery Bridal Lehenga',
      subtitle: 'Intricate Embroidery & Handwork',
      image: luxuryBridalIvoryImg,
    },
    {
      id: 'gallery-handwork-veil',
      title: 'Pearl & Floral Handwork Veil',
      subtitle: 'Zardozi, Mukesh & Embroidery',
      image: luxuryHandworkVeilImg,
    },
    {
      id: 'gallery-bridal-champagne',
      title: 'Champagne Rose Zardozi Lehenga',
      subtitle: 'Handcrafted Pearl & Zardozi',
      image: bridalChampagneImg,
    },
  ],
};

export function getWhatsAppUrl(customText) {
  const text = customText || STORE_INFO.whatsappMessage;
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

export const ABOUT_CONTENT = {
  title: 'The Art of Dressing Beyond Ordinary.',
  subtitle: 'A journey of passion, craftsmanship and individuality.',
  intro: [
    'Pearls – By Mili Mehta is a designer fashion label built on a passion for creativity, an appreciation for craftsmanship and a vision to redefine the way fashion is experienced.',
    'Founded by designer Mili Mehta, Pearls began as a home-based designing journey nearly a decade ago. What started with a love for creating beautiful outfits gradually evolved into a distinctive fashion destination, shaped by years of dedication, creativity and an understanding of individual style.',
    'Over the years, the brand has grown through a commitment to personalised designs, intricate handwork and attention to every detail. Today, Pearls brings together contemporary aesthetics, traditional artistry and modern silhouettes to create fashion that feels personal, expressive and timeless.',
    'A significant milestone in this journey is the opening of its exclusive physical boutique at Ambrosia Business Hub, Vesu, Surat — a space that brings the world of Pearls closer to its customers.',
  ],
  philosophy: {
    heading: 'Our Design Philosophy',
    paragraphs: [
      'At Pearls, we believe that every outfit should reflect the individuality of the person wearing it.',
      'Our design philosophy celebrates the harmony between traditional craftsmanship and contemporary fashion. From intricate embroidery and delicate handwork to refined machine work and distinctive embellishments, every detail contributes to the character of a creation.',
      "We focus on personalised designs that bring our customers' ideas to life, creating outfits that are as individual as the occasions they are made for.",
    ],
  },
  collections: {
    heading: 'Our Collections',
    intro:
      'Our collections bring together a diverse expression of Indian and contemporary fashion, including:',
    items: [
      'Bridal and occasion wear',
      'Designer lehengas and sarees',
      'Custom-designed outfits and couture',
      'Designer blouses and dresses',
      'Contemporary and traditional kurtis',
      'Indo-Western and luxury ethnic wear',
      "Men's suits and occasion wear",
      'Ready-to-wear collections',
    ],
    outro:
      'Each collection reflects our commitment to thoughtful design, fine detailing and craftsmanship.',
  },
  craft: {
    heading: 'The Craft Behind Every Creation',
    paragraphs: [
      'Craftsmanship is at the heart of Pearls.',
      'Our creations feature a range of artistic techniques, including intricate handwork, embroidery, Mukesh work and machine embroidery. Every technique adds its own texture, character and dimension to the design.',
      'We value the beauty of details and the artistry involved in transforming fabrics into thoughtfully designed pieces.',
    ],
  },
  vision: {
    heading: 'The Vision Ahead',
    paragraphs: [
      'From a home-based designing journey to an exclusive boutique in Surat, Pearls continues to evolve with every chapter.',
      'Our vision is to grow beyond boundaries and establish Pearls as an internationally recognised fashion label — bringing our design philosophy, craftsmanship and distinctive creations to a wider audience.',
      'As we move forward, our commitment remains unchanged: to create fashion that celebrates individuality, honours craftsmanship and makes every occasion memorable.',
    ],
  },
  signatureTitle: 'PEARLS — BY MILI MEHTA',
  signatureTagline:
    'Designed with individuality. Defined by craftsmanship. Created to be timeless.',
};

export const FILTER_CATEGORIES = ['All', 'Bridal', 'Womens', 'Mens', 'Kids'];

export const NAV_MENUS = {
  Womens: {
    id: 'Womens',
    label: 'Womens',
    tagline: 'WOMENS COUTURE',
    options: [
      { label: 'Bridal Lehengas', subcategory: 'Lehenga' },
      { label: 'Designer Sarees', subcategory: 'Saree' },
      { label: 'Anarkalis & Kurtis', subcategory: 'Anarkali' },
      { label: 'Couture Dresses', subcategory: 'Dresses' },
      { label: 'Zardozi & Handwork', subcategory: 'Handwork' },
    ],
    featured: [
      {
        id: 'w-lehenga',
        title: 'Zardozi Bridal Lehenga',
        subtitle: 'Bridal Lehengas',
        image: luxuryBridalRedImg,
        subcategory: 'Lehenga',
      },
      {
        id: 'w-saree',
        title: 'Embroidered Silk Saree',
        subtitle: 'Designer Sarees',
        image: sareeImg,
        subcategory: 'Saree',
      },
      {
        id: 'w-anarkali',
        title: 'Ivory Silk Anarkali',
        subtitle: 'Anarkalis & Kurtis',
        image: anarkaliImg,
        subcategory: 'Anarkali',
      },
      {
        id: 'w-handwork',
        title: 'Champagne Zardozi Lehenga',
        subtitle: 'Zardozi & Handwork',
        image: bridalChampagneImg,
        subcategory: 'Handwork',
      },
    ],
  },
  Mens: {
    id: 'Mens',
    label: 'Mens',
    tagline: 'MENSWEAR',
    options: [
      { label: 'Groom Sherwanis', subcategory: 'Sherwani' },
      { label: 'Bandhgala Suits', subcategory: 'Bandhgala' },
      { label: 'Kurta Sets', subcategory: 'Kurta' },
      { label: 'Indo-Western', subcategory: 'Indo-Western' },
    ],
    featured: [
      {
        id: 'm-sherwani',
        title: 'Emerald Zardozi Sherwani',
        subtitle: 'Groom Sherwanis',
        image: mensEmeraldSherwaniImg,
        subcategory: 'Sherwani',
      },
      {
        id: 'm-bandhgala',
        title: 'Ivory Bandhgala Suit',
        subtitle: 'Bandhgala Suits',
        image: mensBandhgalaImg,
        subcategory: 'Bandhgala',
      },
      {
        id: 'm-kurta',
        title: 'Embroidered Kurta Set',
        subtitle: 'Kurta Sets',
        image: mensKurtaImg,
        subcategory: 'Kurta',
      },
      {
        id: 'm-indowestern',
        title: 'Draped Indo-Western',
        subtitle: 'Indo-Western',
        image: mensIndoWesternImg,
        subcategory: 'Indo-Western',
      },
    ],
  },
  Kids: {
    id: 'Kids',
    label: 'Kids',
    tagline: 'KIDS OCCASION WEAR',
    options: [
      { label: 'Girls Lehengas', subcategory: 'Girls Lehenga' },
      { label: 'Boys Sherwanis', subcategory: 'Boys Sherwani' },
      { label: 'Festive Sets', subcategory: 'Girls Festive' },
    ],
    featured: [
      {
        id: 'k-lehenga',
        title: 'Girls Rose Zardozi Lehenga',
        subtitle: 'Girls Lehengas',
        image: kidsLehengaImg,
        subcategory: 'Girls Lehenga',
      },
      {
        id: 'k-sherwani',
        title: 'Boys Raw Silk Sherwani',
        subtitle: 'Boys Sherwanis',
        image: kidsSherwaniImg,
        subcategory: 'Boys Sherwani',
      },
      {
        id: 'k-festive-girl',
        title: 'Girls Mint Organza Lehenga',
        subtitle: 'Festive Sets',
        image: kidsGirlsOrganzaImg,
        subcategory: 'Girls Festive',
      },
      {
        id: 'k-festive-boy',
        title: 'Boys Maroon Velvet Achkan',
        subtitle: 'Boys Sherwanis',
        image: kidsBoysAchkanImg,
        subcategory: 'Boys Festive',
      },
    ],
  },
};

export const COLLECTION_ITEMS = [
  // Womens
  {
    id: 'crimson-zardozi-lehenga',
    index: '01',
    name: 'Crimson Zardozi Bridal Lehenga',
    category: 'Womens',
    subcategory: 'Lehenga',
    subtitle: 'Womens · Zardozi Work',
    price: '₹ 1,55,000',
    image: luxuryBridalRedImg,
    craftDetails: 'Handcrafted crimson raw silk with antique gold zardozi & resham embroidery.',
  },
  {
    id: 'ivory-embroidery-lehenga',
    index: '02',
    name: 'Ivory Embroidery Bridal Lehenga',
    category: 'Womens',
    subcategory: 'Lehenga',
    subtitle: 'Womens · Embroidery Handwork',
    price: '₹ 1,42,000',
    image: luxuryBridalIvoryImg,
    craftDetails: 'Ivory silk lehenga featuring intricate handwork, pearls & scalloped dupatta.',
  },
  {
    id: 'champagne-zardozi-bridal',
    index: '03',
    name: 'Champagne Rose Zardozi Lehenga',
    category: 'Womens',
    subcategory: 'Handwork',
    subtitle: 'Womens · Zardozi & Pearl Work',
    price: '₹ 1,68,000',
    image: bridalChampagneImg,
    craftDetails: 'Champagne gold bridal lehenga with rose-pink undertones and pearl handwork.',
  },
  {
    id: 'pearl-handwork-veil',
    index: '04',
    name: 'Pearl & Floral Handwork Veil',
    category: 'Womens',
    subcategory: 'Handwork',
    subtitle: 'Womens · Zardozi & Mukesh Work',
    price: '₹ 1,18,500',
    image: luxuryHandworkVeilImg,
    craftDetails: 'Sheer organza veil embellished with floral handwork, pearls & Mukesh detailing.',
  },
  {
    id: 'draped-silk-saree',
    index: '05',
    name: 'Draped Embroidered Silk Saree',
    category: 'Womens',
    subcategory: 'Saree',
    subtitle: 'Womens · Handwork Saree',
    price: '₹ 62,900',
    image: sareeImg,
    craftDetails: 'Pre-draped pure silk saree with delicate border embroidery.',
  },
  {
    id: 'ivory-silk-anarkali',
    index: '06',
    name: 'Ivory Embroidered Silk Anarkali',
    category: 'Womens',
    subcategory: 'Anarkali',
    subtitle: 'Womens · Traditional Kurti & Anarkali',
    price: '₹ 89,900',
    image: anarkaliImg,
    craftDetails: 'Floor-length Chanderi silk anarkali with tonal threadwork.',
  },
  {
    id: 'champagne-handwork-gown',
    index: '07',
    name: 'Champagne Beaded Couture Dress',
    category: 'Womens',
    subcategory: 'Dresses',
    subtitle: 'Womens · Handwork Dress',
    price: '₹ 94,500',
    image: womensHandworkDressImg,
    craftDetails: 'Contemporary silhouette with hand-beaded cape sleeves.',
  },
  {
    id: 'pearl-zardozi-bridal-lehenga',
    index: '08',
    name: 'Pearl & Zardozi Bridal Lehenga',
    category: 'Womens',
    subcategory: 'Handwork',
    subtitle: 'Womens · Zardozi Handwork',
    price: '₹ 1,75,000',
    image: pearlBridalImg,
    craftDetails: 'Signature Pearls bridal lehenga crafted over 240 hours.',
  },
  {
    id: 'heritage-zardozi-sharara',
    index: '09',
    name: 'Zardozi Handwork Sharara Set',
    category: 'Womens',
    subcategory: 'Handwork',
    subtitle: 'Womens · Embroidery & Zardozi',
    price: '₹ 1,12,000',
    image: heirloomImg,
    craftDetails: 'Heritage sharara ensemble with traditional zardozi motifs.',
  },
  {
    id: 'gold-zardozi-lehenga',
    index: '10',
    name: 'Gold Zardozi Work Lehenga',
    category: 'Womens',
    subcategory: 'Lehenga',
    subtitle: 'Womens · Zardozi Work',
    price: '₹ 1,48,500',
    image: lehengaImg,
    craftDetails: 'Rich gold-embroidered bridal lehenga with velvet accents.',
  },
  {
    id: 'sculpted-couture-dress',
    index: '11',
    name: 'Embroidered Evening Couture Dress',
    category: 'Womens',
    subcategory: 'Dresses',
    subtitle: 'Womens · Indo-Western Couture',
    price: '₹ 79,500',
    image: coutureImg,
    craftDetails: 'Modern Indo-Western evening gown with sculpted drape.',
  },
  {
    id: 'crimson-twin-bridal-edit',
    index: '12',
    name: 'Royal Crimson Bridal Ensemble',
    category: 'Womens',
    subcategory: 'Lehenga',
    subtitle: 'Womens · Bridal Couture',
    price: '₹ 1,62,000',
    image: luxuryCrimsonDuoImg,
    craftDetails: 'Deep crimson bridal lehenga with intricate gold dabka work.',
  },

  // Mens
  {
    id: 'emerald-zardozi-sherwani',
    index: '01',
    name: 'Emerald Green Zardozi Sherwani',
    category: 'Mens',
    subcategory: 'Sherwani',
    subtitle: 'Mens · Groom Couture',
    price: '₹ 84,500',
    image: mensEmeraldSherwaniImg,
    craftDetails: 'Emerald raw silk sherwani with antique gold zardozi & silk stole.',
  },
  {
    id: 'zardozi-groom-sherwani',
    index: '02',
    name: 'Royal Zardozi Groom Sherwani',
    category: 'Mens',
    subcategory: 'Sherwani',
    subtitle: 'Mens · Zardozi Work',
    price: '₹ 78,500',
    image: sherwaniImg,
    craftDetails: 'Classic groom sherwani tailored in handwoven silk.',
  },
  {
    id: 'ivory-bandhgala-suit',
    index: '03',
    name: 'Ivory Raw Silk Bandhgala Suit',
    category: 'Mens',
    subcategory: 'Bandhgala',
    subtitle: 'Mens · Tailored Suit',
    price: '₹ 64,900',
    image: mensBandhgalaImg,
    craftDetails: 'Structured ivory bandhgala with subtle metallic threadwork.',
  },
  {
    id: 'espresso-zardozi-kurta',
    index: '04',
    name: 'Espresso Zardozi Kurta & Jacket',
    category: 'Mens',
    subcategory: 'Kurta',
    subtitle: 'Mens · Handwork & Embroidery',
    price: '₹ 42,500',
    image: mensKurtaImg,
    craftDetails: 'Espresso silk kurta paired with an embroidered Nehru jacket.',
  },
  {
    id: 'champagne-indowestern-achkan',
    index: '05',
    name: 'Champagne Draped Indo-Western',
    category: 'Mens',
    subcategory: 'Indo-Western',
    subtitle: 'Mens · Occasion Wear',
    price: '₹ 58,900',
    image: mensIndoWesternImg,
    craftDetails: 'Asymmetric draped Indo-Western achkan for receptions.',
  },

  // Kids (4 completely distinct outfits & photos)
  {
    id: 'girls-rose-zardozi-lehenga',
    index: '01',
    name: 'Girls Rose Zardozi Lehenga',
    category: 'Kids',
    subcategory: 'Girls Lehenga',
    subtitle: 'Kids · Zardozi Handwork',
    price: '₹ 24,500',
    image: kidsLehengaImg,
    craftDetails: 'Dusty rose silk lehenga with soft lining and zardozi border.',
  },
  {
    id: 'boys-ivory-silk-sherwani',
    index: '02',
    name: 'Boys Ivory Raw Silk Sherwani',
    category: 'Kids',
    subcategory: 'Boys Sherwani',
    subtitle: 'Kids · Occasion Wear',
    price: '₹ 21,900',
    image: kidsSherwaniImg,
    craftDetails: 'Ivory raw silk sherwani crafted for comfort and celebrations.',
  },
  {
    id: 'girls-mint-organza-lehenga',
    index: '03',
    name: 'Girls Mint Organza & Pearl Lehenga',
    category: 'Kids',
    subcategory: 'Girls Festive',
    subtitle: 'Kids · Embroidery & Pearl Work',
    price: '₹ 26,500',
    image: kidsGirlsOrganzaImg,
    craftDetails: 'Pastel mint organza lehenga with delicate pearl & gold embroidery.',
  },
  {
    id: 'boys-maroon-velvet-achkan',
    index: '04',
    name: 'Boys Maroon Velvet Zardozi Achkan',
    category: 'Kids',
    subcategory: 'Boys Festive',
    subtitle: 'Kids · Zardozi Occasion Wear',
    price: '₹ 23,500',
    image: kidsBoysAchkanImg,
    craftDetails: 'Deep maroon velvet achkan with gold zardozi collar & cuffs.',
  },

  // Bridal & Additional Couture Edits (32+ total items)
  {
    id: 'bridal-maharani-crimson',
    index: '01',
    name: 'Maharani Crimson Zardozi Lehenga',
    category: 'Bridal',
    subcategory: 'Lehenga',
    subtitle: 'Bridal · Heavy Zardozi',
    price: '₹ 1,85,000',
    image: luxuryBridalRedImg,
    cropPosition: 'center 15%',
    craftDetails: 'Signature bridal lehenga with 240+ hours of hand-embroidered zardozi.',
  },
  {
    id: 'bridal-ivory-royal',
    index: '02',
    name: 'Noor Ivory Pearl Bridal Lehenga',
    category: 'Bridal',
    subcategory: 'Lehenga',
    subtitle: 'Bridal · Pearl & Dabka',
    price: '₹ 1,64,000',
    image: luxuryBridalIvoryImg,
    cropPosition: 'center 15%',
    craftDetails: 'Ivory raw silk bridal lehenga with pearl tassels and scalloped veil.',
  },
  {
    id: 'bridal-champagne-rose',
    index: '03',
    name: 'Champagne Rose Bridal Couture',
    category: 'Bridal',
    subcategory: 'Lehenga',
    subtitle: 'Bridal · Handwork & Mukesh',
    price: '₹ 1,72,000',
    image: bridalChampagneImg,
    cropPosition: 'center 20%',
    craftDetails: 'Champagne gold bridal ensemble with rose-pink zardozi borders.',
  },
  {
    id: 'bridal-veil-ensemble',
    index: '04',
    name: 'Heirloom Pearl Veil Bridal Set',
    category: 'Bridal',
    subcategory: 'Handwork',
    subtitle: 'Bridal · Intricate Handwork',
    price: '₹ 1,45,000',
    image: luxuryHandworkVeilImg,
    cropPosition: 'center 20%',
    craftDetails: 'Delicate floral handwork veil paired with embroidered blouse.',
  },
  {
    id: 'bridal-twin-crimson',
    index: '05',
    name: 'Ruhani Crimson Bridal Trousseau',
    category: 'Bridal',
    subcategory: 'Lehenga',
    subtitle: 'Bridal · Heritage Zardozi',
    price: '₹ 1,90,000',
    image: luxuryCrimsonDuoImg,
    cropPosition: 'center 20%',
    craftDetails: 'Royal crimson bridal trousseau crafted for grand wedding ceremonies.',
  },
  {
    id: 'bridal-pearl-edition',
    index: '06',
    name: 'Pearls Signature Bridal Lehenga',
    category: 'Bridal',
    subcategory: 'Handwork',
    subtitle: 'Bridal · Pearl & Crystal',
    price: '₹ 1,78,000',
    image: pearlBridalImg,
    cropPosition: 'center 20%',
    craftDetails: 'Hand-placed pearls and antique gold dabka on pure silk.',
  },
  {
    id: 'womens-reception-saree',
    index: '13',
    name: 'Reception Gold-Border Silk Saree',
    category: 'Womens',
    subcategory: 'Saree',
    subtitle: 'Womens · Reception Edit',
    price: '₹ 68,500',
    image: sareeImg,
    cropPosition: 'center 15%',
    craftDetails: 'Fluid silk saree with hand-embroidered pallu.',
  },
  {
    id: 'womens-sangeet-anarkali',
    index: '14',
    name: 'Sangeet Chanderi Silk Anarkali',
    category: 'Womens',
    subcategory: 'Anarkali',
    subtitle: 'Womens · Festive Couture',
    price: '₹ 92,000',
    image: anarkaliImg,
    cropPosition: 'center 15%',
    craftDetails: 'Flared Chanderi anarkali with delicate zari motifs.',
  },
  {
    id: 'womens-cocktail-gown',
    index: '15',
    name: 'Cocktail Beaded Cape Dress',
    category: 'Womens',
    subcategory: 'Dresses',
    subtitle: 'Womens · Evening Couture',
    price: '₹ 98,000',
    image: womensHandworkDressImg,
    cropPosition: 'center 15%',
    craftDetails: 'Hand-beaded champagne cape gown for cocktail evenings.',
  },
  {
    id: 'mens-royal-baraat-sherwani',
    index: '06',
    name: 'Baraat Emerald Silk Sherwani',
    category: 'Mens',
    subcategory: 'Sherwani',
    subtitle: 'Mens · Wedding Ceremony',
    price: '₹ 88,500',
    image: mensEmeraldSherwaniImg,
    cropPosition: 'center 15%',
    craftDetails: 'Deep emerald raw silk sherwani with antique gold zardozi.',
  },
  {
    id: 'mens-reception-bandhgala',
    index: '07',
    name: 'Reception Ivory Bandhgala',
    category: 'Mens',
    subcategory: 'Bandhgala',
    subtitle: 'Mens · Tailored Suit',
    price: '₹ 67,500',
    image: mensBandhgalaImg,
    cropPosition: 'center 15%',
    craftDetails: 'Crisp ivory bandhgala suit with handcrafted buttons.',
  },
];

export const OCCASION_OPTIONS = [
  'Bridal & Occasion Wear',
  'Designer Lehenga & Saree',
  'Custom-Designed Couture',
  "Men's Suits & Occasion Wear",
  'Indo-Western & Luxury Ethnic',
];

export const CONSULTATION_FORMATS = [
  'Surat Atelier — Vesu (In-Person)',
  'Private Video Consultation',
  'Virtual Bridal Styling',
];

export const FOOTER_COLUMNS = [
  {
    heading: 'EXPLORE',
    links: [
      { label: 'Womens', filter: 'Womens' },
      { label: 'Mens', filter: 'Mens' },
      { label: 'Kids', filter: 'Kids' },
      { label: 'Find Store', href: '#find-store' },
    ],
  },
  {
    heading: 'BOUTIQUE',
    links: [
      { label: 'About Mili Mehta', href: '#about' },
      { label: 'Book Appointment', href: '#consultation' },
      { label: 'Craftsmanship', href: '#our-world' },
    ],
  },
  {
    heading: 'CONNECT',
    links: [
      { label: 'WhatsApp Concierge', href: '#whatsapp' },
      { label: 'Instagram', href: '#footer' },
      { label: 'Facebook', href: '#footer' },
    ],
  },
];

export function filterCollection(
  items,
  category,
  subcategory,
  searchQuery,
  wishlistOnly,
  wishlistIds
) {
  const query = searchQuery.trim().toLowerCase();

  if (wishlistOnly) {
    return items.filter((item) => wishlistIds.includes(item.id));
  }

  let result = items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesSub =
      !subcategory ||
      subcategory === 'All' ||
      item.subcategory === subcategory;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.subcategory.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query);
    return matchesCategory && matchesSub && matchesQuery;
  });

  if (category === 'All' && (!subcategory || subcategory === 'All') && !query) {
    result = [
      items[0],
      items[1],
      items[2],
      items[12],
      items[14],
      items[17],
      items[19],
      items[20],
    ];
  }

  return result;
}
