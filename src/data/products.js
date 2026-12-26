export const FREE_SHIPPING_THRESHOLD = 45;

export const GRIND_OPTIONS = [
  'Whole Bean',
  'Espresso',
  'French Press',
  'Pour Over',
  'Cold Brew',
];

export const WEIGHT_OPTIONS = ['250g', '500g', '1kg'];

export const CATEGORIES = [
  'All',
  'Single Origin',
  'Espresso',
  'Filter',
  'Decaf',
];

export const PRODUCTS = [
  {
    id: 'ethiopia-yirgacheffe',
    name: 'Ethiopia Yirgacheffe',
    origin: 'Gedeb, Yirgacheffe',
    roastLevel: 'Light',
    category: 'Single Origin',
    tastingNotes: ['Jasmine', 'Bergamot', 'Honey'],
    description:
      'A luminous washed lot grown at 2,100 meters. Tea-like clarity with floral aromatics and a crisp citrus finish.',
    image:
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=80',
    defaults: {
      grind: 'Whole Bean',
      weight: '250g',
    },
    prices: {
      '250g': 19,
      '500g': 35,
      '1kg': 64,
    },
  },
  {
    id: 'kora-house-espresso',
    name: 'Kora House Espresso',
    origin: 'Brazil & Guatemala',
    roastLevel: 'Medium',
    category: 'Espresso',
    tastingNotes: ['Dark Chocolate', 'Toasted Hazelnut', 'Caramel'],
    description:
      'Our flagship daily blend crafted for syrupy crema, balanced sweetness, and velvety structure with or without milk.',
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
    defaults: {
      grind: 'Espresso',
      weight: '500g',
    },
    prices: {
      '250g': 17,
      '500g': 31,
      '1kg': 56,
    },
  },
  {
    id: 'colombia-huila-pink-bourbon',
    name: 'Colombia Huila',
    origin: 'San Agustín, Huila',
    roastLevel: 'Light',
    category: 'Filter',
    tastingNotes: ['Red Currant', 'Panelas', 'Blood Orange'],
    description:
      'Pink Bourbon micro-lot roasted delicately to highlight bright stone-fruit sweetness and a clean, lingering finish.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    defaults: {
      grind: 'Pour Over',
      weight: '250g',
    },
    prices: {
      '250g': 20,
      '500g': 37,
      '1kg': 68,
    },
  },
  {
    id: 'kenya-nyeri-aa',
    name: 'Kenya Nyeri AA',
    origin: 'Nyeri Highlands',
    roastLevel: 'Light',
    category: 'Single Origin',
    tastingNotes: ['Blackberry', 'Grapefruit', 'Raw Sugar'],
    description:
      'Double-washed SL28 and SL34 varietals delivering vibrant berry acidity balanced by a juicy, structured body.',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    defaults: {
      grind: 'Whole Bean',
      weight: '250g',
    },
    prices: {
      '250g': 22,
      '500g': 40,
      '1kg': 74,
    },
  },
  {
    id: 'velvet-dark-roast',
    name: 'Velvet Obsidian',
    origin: 'Sumatra & Colombia',
    roastLevel: 'Dark',
    category: 'Espresso',
    tastingNotes: ['Bittersweet Cocoa', 'Cedar', 'Molasses'],
    description:
      'Slow-roasted for deep caramelized richness, low acidity, and a heavy, lingering finish tailored for espresso and French press.',
    image:
      'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
    defaults: {
      grind: 'French Press',
      weight: '500g',
    },
    prices: {
      '250g': 18,
      '500g': 33,
      '1kg': 60,
    },
  },
  {
    id: 'sugarcane-decaf-colombia',
    name: 'Sugarcane Decaf',
    origin: 'Popayán, Colombia',
    roastLevel: 'Medium',
    category: 'Decaf',
    tastingNotes: ['Milk Chocolate', 'Baked Apple', 'Almond'],
    description:
      'Naturally decaffeinated using ethyl acetate derived from fermented sugarcane—all the sweetness and body, none of the jitters.',
    image:
      'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=900&q=80',
    defaults: {
      grind: 'Whole Bean',
      weight: '250g',
    },
    prices: {
      '250g': 18,
      '500g': 33,
      '1kg': 60,
    },
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'The Yirgacheffe arrived two days off roast and smelled unreal the moment I opened the bag. Best morning pour-over I have brewed all year.',
    author: 'Elena M.',
    role: 'Home Barista · Portland',
  },
  {
    id: 't2',
    quote:
      'Kora House Espresso dials in effortlessly. Consistent crema, sweet chocolate finish, and zero bitterness even as a straight double shot.',
    author: 'Marcus T.',
    role: 'Architect · Seattle',
  },
  {
    id: 't3',
    quote:
      'I finally found a decaf that tastes like real specialty coffee. Ordering the 500g bag every two weeks has become my evening ritual.',
    author: 'Hannah L.',
    role: 'Designer · San Francisco',
  },
];