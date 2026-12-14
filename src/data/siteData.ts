// =============================================================================
// ARAXXA FOODS PVT. LTD. / UJAS "Premium Quality" — SINGLE SOURCE OF TRUTH
// Swap IMG_HERO and IMG_PACK below with your real photography in one edit.
// =============================================================================

export const IMG_HERO = '/src/assets/images/hero_wheat_scene_1796110450866.jpg';
export const IMG_PACK = '/src/assets/images/ujas_product_pack_1796110449470.jpg';

export const SITE_CONFIG = {
  companyName: 'ARAXXA FOODS PVT. LTD.',
  companyShort: 'ARAXXA FOODS',
  brandName: 'UJAS',
  brandTagline: 'Premium Quality',
  brandAttribution: 'A brand by Araxxa Foods',
  brandAttributionFull: 'A brand by Araxxa Foods Private Limited',
  foundedYear: 2016,
  incorporationDate: '29 June 2015',
  cin: 'U15122GJ2015PTC083697',
  primaryEmail: 'info@araxxafoods.in',
  contactEmail: 'contact@araxxafoods.in',
  phonePrimary: '+91 720 104 2999',
  phonePrimaryRaw: '+917201042999',
  phoneSecondary: '',
  phoneSecondaryRaw: '',
  whatsappNumber: '917201042999',
  address:
    'Bavla, Ahmedabad, Gujarat, India',
  mapQuery: 'Araxxa Foods Private Limited, Bavla, Ahmedabad, Gujarat',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Araxxa+Foods+Private+Limited+Bavla+Ahmedabad+Gujarat',
  footerSummary:
    'Leading providers in the industry for bulk supply of Sooji Flour, Maida Flour, and Rava Flour, ensuring superior quality standards.',
  copyrightText:
    '© 2025 ARAXXA FOODS | All Rights Reserved | Developed & Maintained BY TECHNOADVISER',
  socials: [
    { name: 'Facebook', href: 'https://facebook.com', label: 'Visit Araxxa Foods on Facebook' },
    { name: 'X', href: 'https://x.com', label: 'Visit Araxxa Foods on X' },
    { name: 'Instagram', href: 'https://instagram.com', label: 'Visit Araxxa Foods on Instagram' },
    { name: 'YouTube', href: 'https://youtube.com', label: 'Visit Araxxa Foods on YouTube' },
    { name: 'LinkedIn', href: 'https://linkedin.com', label: 'Visit Araxxa Foods on LinkedIn' },
  ],
} as const;

export type ProductCategory = 'Flours' | 'Semolina & Rava' | 'By-products';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  q: string;
  a: string;
}

export interface ProductVariant {
  name: string;
  description: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  displayTitle: string;
  category: ProductCategory;
  channelTags: ('Bulk / B2B' | 'Retail packs')[];
  tagline: string;
  shortDescription: string;
  overview: string;
  texture: string;
  bestFor: string;
  packSizes: string[];
  packNote?: string;
  filterCss: string;
  ribbonColor: string;
  ribbonText: string;
  benefits: string[];
  specifications: ProductSpec[];
  uses: string[];
  variants?: ProductVariant[];
  relatedRecipes: string[];
  faqs: ProductFaq[];
  clientNote?: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'chakki-atta',
    name: 'Chakki Atta',
    displayTitle: 'Chakki Fresh Atta',
    category: 'Flours',
    channelTags: ['Retail packs', 'Bulk / B2B'],
    tagline: '100% whole wheat flour for soft, wholesome and delicious rotis.',
    shortDescription: '100% whole wheat flour for soft, wholesome and delicious rotis.',
    overview:
      'UJAS Chakki Fresh Atta is milled with stone-ground style freshness from carefully sourced wheat grains. Crafted to retain natural wheat aroma and balanced water absorption, it yields soft, wholesome rotis, parathas, and phulkas for everyday meals.',
    texture: 'Fine whole-wheat with natural bran',
    bestFor: 'Soft rotis, parathas, phulkas, chapatis',
    packSizes: ['1 Kg', '5 Kg', '10 Kg', '25 Kg'],
    packNote: 'Pack sizes editable for distributor & retail requirements.',
    filterCss: 'contrast(1.03) saturate(1.04)',
    ribbonColor: '#8B1E2D',
    ribbonText: 'Chakki Fresh Atta',
    benefits: [
      'Carefully sourced whole wheat grains',
      'Stone-ground style freshness & soft dough',
      'Hygienically processed with no additives',
      'Consistent roti softness across batches',
    ],
    specifications: [
      { label: 'Product Type', value: 'Whole Wheat Flour (Chakki Style)' },
      { label: 'Appearance', value: 'Warm cream with fine natural wheat specks' },
      { label: 'Aroma & Taste', value: 'Natural sweet wheat aroma (indicative)' },
      { label: 'Packaging Options', value: '1 Kg, 5 Kg, 10 Kg, 25 Kg (editable)' },
      { label: 'Storage', value: 'Store in a cool, dry and hygienic place' },
    ],
    uses: ['Everyday soft phulkas & rotis', 'Layered parathas & stuffed parathas', 'Traditional homestyle theplas'],
    relatedRecipes: ['soft-rotis', 'golden-puris'],
    faqs: [
      {
        q: 'Is UJAS Chakki Fresh Atta suitable for both home kitchens and bulk buyers?',
        a: 'Yes. It is packed for household convenience as well as supplied in larger bags for institutional kitchens and distributors.',
      },
      {
        q: 'Are any additives or preservatives added?',
        a: 'No. In line with the UJAS Quality Promise, our flours are hygienically processed with no additives.',
      },
    ],
  },
  {
    slug: 'maida-gold',
    name: 'Maida Gold',
    displayTitle: 'Gold Maida',
    category: 'Flours',
    channelTags: ['Retail packs', 'Bulk / B2B'],
    tagline: 'Refined for a smooth texture, ideal for puris, naans, cakes and baked creations.',
    shortDescription: 'Refined for a smooth texture, ideal for puris, naans, cakes and baked creations.',
    overview:
      'UJAS Gold Maida is finely refined wheat flour milled using modern equipment and checked in our in-house quality laboratory. Its smooth, uniform consistency makes it a dependable choice for crisp golden puris, restaurant-style naans, snacks, cakes, and festive sweets.',
    texture: 'Ultra-smooth, bright refined flour',
    bestFor: 'Puris, naans, cakes, snacks & baked creations',
    packSizes: ['500 gm', '1 Kg', '5 Kg', '25 Kg'],
    filterCss: 'hue-rotate(-8deg) brightness(1.04) saturate(1.08)',
    ribbonColor: '#A8782E',
    ribbonText: 'Gold Maida',
    benefits: [
      'Smooth, uniform refined texture',
      'Consistent dough elasticity for naans & puris',
      'Hygienic milling & in-house QC checked',
      'Available in retail and bulk supply packs',
    ],
    specifications: [
      { label: 'Product Type', value: 'Refined Wheat Flour (Gold Grade)' },
      { label: 'Texture', value: 'Silky, finely sifted uniform granulation' },
      { label: 'Suitable Applications', value: 'Puris, naans, cakes, samosas, pastries' },
      { label: 'Packaging Options', value: '500 gm, 1 Kg, 5 Kg, 25 Kg' },
      { label: 'Supply Mode', value: 'Retail & Bulk B2B distribution' },
    ],
    uses: ['Fluffy golden puris and bhaturas', 'Tandoori naans and kulchas', 'Cakes, pastries, and traditional sweets'],
    relatedRecipes: ['golden-puris', 'butter-naan'],
    faqs: [
      {
        q: 'What makes Gold Maida different from Bakery Maida?',
        a: 'Gold Maida is versatile for both everyday home cooking (puris, naans, snacks, cakes) and commercial kitchens, while Bakery Maida is tailored specifically for high-volume commercial bakery production.',
      },
      {
        q: 'Can we order bulk quantities of Gold Maida?',
        a: 'Yes, Araxxa Foods specializes in high-volume bulk distribution of Maida Flour with reliable in-house logistics.',
      },
    ],
  },
  {
    slug: 'sooji',
    name: 'Sooji',
    displayTitle: 'UJAS Sooji',
    category: 'Semolina & Rava',
    channelTags: ['Retail packs', 'Bulk / B2B'],
    tagline: 'Premium quality semolina, perfect for halwa, upma and a variety of homestyle dishes.',
    shortDescription: 'Premium quality semolina, perfect for halwa, upma and a variety of homestyle dishes.',
    overview:
      'UJAS Sooji is premium quality wheat semolina milled for clean granulation, rich golden roasting behaviour, and wholesome flavour. Available across Sooji Semolina Bold and Durum Wheat Semolina varieties to serve both household kitchens and bulk food processors.',
    texture: 'Clean, even granular semolina',
    bestFor: 'Halwa, upma, uttapam, kheer & snacks',
    packSizes: ['500 gm', '25 Kg'],
    filterCss: 'hue-rotate(16deg) brightness(1.03) saturate(1.1)',
    ribbonColor: '#C77B30',
    ribbonText: 'Premium Sooji',
    benefits: [
      'Even granulation for fluffy, non-sticky cooking',
      'Rich golden roast aroma for festive halwa',
      'Available in Bold & Durum Wheat varieties',
      'Core bulk-distribution speciality of Araxxa Foods',
    ],
    specifications: [
      { label: 'Product Type', value: 'Wheat Semolina (Sooji)' },
      { label: 'Available Varieties', value: 'Sooji Semolina Bold, Durum Wheat Semolina' },
      { label: 'Texture', value: 'Clean, uniform golden-cream granules' },
      { label: 'Packaging Options', value: '500 gm, 25 Kg' },
      { label: 'Supply Mode', value: 'Retail packs & Bulk B2B supply' },
    ],
    uses: ['Traditional Sooji Halwa & Sheera', 'Savoury morning Upma & Rava Idli', 'Crispy Suji toast, dhokla & snacks'],
    variants: [
      {
        name: 'Sooji Semolina Bold',
        description: 'Slightly bolder, distinct granules prized for fluffy halwa and savoury breakfasts.',
      },
      {
        name: 'Durum Wheat Semolina',
        description: 'Rich amber-toned semolina suited to specialty culinary and food-processing applications.',
      },
    ],
    relatedRecipes: ['sooji-halwa', 'vegetable-upma'],
    faqs: [
      {
        q: 'Which Sooji varieties does Araxxa Foods offer?',
        a: 'We supply Sooji Semolina Bold and Durum Wheat Semolina in both retail and bulk packaging.',
      },
      {
        q: 'Is bulk supply available across Gujarat and Pan-India?',
        a: 'Yes. High-volume bulk distribution of Sooji Flour is one of Araxxa Foods’ core specialties.',
      },
    ],
  },
];

// Home Section (c) 3D Coverflow Carousel order
export const CAROUSEL_PRODUCTS = [
  { title: 'Chakki Fresh Atta', slug: 'chakki-atta', category: 'Flours', filterCss: 'contrast(1.03) saturate(1.04)', ribbonColor: '#8B1E2D' },
  { title: 'Gold Maida', slug: 'maida-gold', category: 'Flours', filterCss: 'hue-rotate(-8deg) brightness(1.04) saturate(1.08)', ribbonColor: '#A8782E' },
  { title: 'Ujas Sooji', slug: 'sooji', category: 'Semolina & Rava', filterCss: 'hue-rotate(16deg) brightness(1.03) saturate(1.1)', ribbonColor: '#C77B30' },
];

export const FEATURED_TRIO = [
  {
    slug: 'chakki-atta',
    name: 'Chakki Fresh Atta',
    description: '100% whole wheat flour for soft, wholesome and delicious rotis.',
  },
  {
    slug: 'maida-gold',
    name: 'Gold Maida',
    description: 'Refined for a smooth texture, ideal for puris, naans, cakes and baked creations.',
  },
  {
    slug: 'sooji',
    name: 'Sooji',
    description: 'Premium quality semolina, perfect for halwa, upma and a variety of homestyle dishes.',
  },
];

export interface RecipeItem {
  id: string;
  title: string;
  featuredOnHome: boolean;
  productSlug: string;
  productName: string;
  prepTime: string;
  servings: string;
  summary: string;
  imageCrop: string;
  ingredients: string[];
  steps: string[];
}

export const RECIPES: RecipeItem[] = [
  {
    id: 'soft-rotis',
    title: 'Soft Rotis with Chakki Fresh Atta',
    featuredOnHome: true,
    productSlug: 'chakki-atta',
    productName: 'UJAS Chakki Fresh Atta',
    prepTime: '20 mins',
    servings: '4 servings',
    summary: 'Light, puffed everyday phulkas that stay warm and tender for hours.',
    imageCrop: 'object-[68%_72%]',
    ingredients: [
      '2 cups UJAS Chakki Fresh Atta',
      '3/4 to 1 cup lukewarm water',
      'A pinch of salt (optional)',
      '1 tsp ghee for brushing',
    ],
    steps: [
      'Combine UJAS Chakki Fresh Atta and salt in a wide mixing bowl.',
      'Gradually add lukewarm water and knead into a smooth, supple dough for 5 minutes.',
      'Cover with a damp cloth and rest for 15 minutes so the grain hydrates evenly.',
      'Divide into equal portions, roll into thin circles, and cook on a hot tawa until light golden spots appear, then puff directly over flame.',
      'Brush lightly with ghee and serve hot.',
    ],
  },
  {
    id: 'golden-puris',
    title: 'Golden Puris with Gold Maida',
    featuredOnHome: true,
    productSlug: 'maida-gold',
    productName: 'UJAS Gold Maida',
    prepTime: '25 mins',
    servings: '4 servings',
    summary: 'Fluffy, crisp-edged golden puris perfect for festive spreads and Sunday mornings.',
    imageCrop: 'object-[55%_55%]',
    ingredients: [
      '2 cups UJAS Gold Maida',
      '1 tbsp oil or melted ghee',
      '1/2 tsp salt',
      'Warm water as needed for a firm dough',
      'Oil for deep frying',
    ],
    steps: [
      'Rub oil and salt into UJAS Gold Maida until evenly combined.',
      'Add water little by little and knead into a firm, smooth dough (stiffer than roti dough).',
      'Rest covered for 10 minutes, then roll small portions into even discs.',
      'Slide gently into hot oil and press softly with a slotted spoon until each puri puffs golden.',
      'Drain on absorbent paper and serve immediately with curry or halwa.',
    ],
  },
  {
    id: 'sooji-halwa',
    title: 'Sooji Halwa with UJAS Sooji',
    featuredOnHome: true,
    productSlug: 'sooji',
    productName: 'UJAS Sooji',
    prepTime: '20 mins',
    servings: '4 servings',
    summary: 'Aromatic, velvety saffron-cardamom sheera roasted to rich golden perfection.',
    imageCrop: 'object-[72%_58%]',
    ingredients: [
      '1 cup UJAS Sooji',
      '3/4 cup pure ghee',
      '1 cup sugar (adjust to taste)',
      '3 cups hot water or milk',
      '1/2 tsp cardamom powder, sliced almonds & cashews, pinch of saffron',
    ],
    steps: [
      'Warm ghee in a heavy-bottomed kadhai and lightly toast cashews and almonds; set aside.',
      'Add UJAS Sooji and roast slowly on medium-low heat, stirring continuously until fragrant and golden.',
      'Carefully pour in hot water steeped with saffron while stirring to keep the mixture smooth.',
      'Once absorbed, stir in sugar and cardamom powder and cook until the halwa glistens and leaves the sides of the pan.',
      'Garnish with toasted nuts and serve warm.',
    ],
  },
  {
    id: 'vegetable-upma',
    title: 'Homestyle Vegetable Upma',
    featuredOnHome: false,
    productSlug: 'rava',
    productName: 'UJAS Upma Rava',
    prepTime: '20 mins',
    servings: '3 servings',
    summary: 'Fluffy, tempered breakfast upma tossed with curry leaves, mustard seeds, and crisp vegetables.',
    imageCrop: 'object-[50%_68%]',
    ingredients: [
      '1 cup UJAS Upma Rava',
      '2 tbsp oil or ghee',
      '1 tsp mustard seeds, 1 tsp urad dal, curry leaves & green chilli',
      '1 finely chopped onion, carrots & green peas',
      '2.5 cups hot water, salt & fresh lemon juice',
    ],
    steps: [
      'Dry-roast UJAS Upma Rava on low heat for 3-4 minutes until aromatic; transfer to a plate.',
      'Temper mustard seeds, urad dal, curry leaves, and chillies in oil.',
      'Sauté onions and vegetables until tender-crisp.',
      'Pour in hot water and salt, bring to a gentle boil, and slowly rain in the roasted rava while stirring.',
      'Cover and steam on low heat for 3 minutes, fluff with a fork, and finish with lemon juice and coriander.',
    ],
  },
  {
    id: 'rava-dhokla',
    title: 'Soft Gujarati Rava Dhokla',
    featuredOnHome: false,
    productSlug: 'rava',
    productName: 'UJAS Upma Rava',
    prepTime: '30 mins',
    servings: '4 servings',
    summary: 'Spongy steamed semolina dhokla topped with fragrant sesame-mustard tempering.',
    imageCrop: 'object-[60%_62%]',
    ingredients: [
      '1.5 cups UJAS Upma Rava',
      '1 cup fresh curd (yogurt) + 1/2 cup water',
      '1 tsp ginger-green chilli paste & salt',
      '1 tsp fruit salt (eno) for steaming',
      'Tempering: oil, mustard seeds, sesame seeds, curry leaves',
    ],
    steps: [
      'Whisk UJAS Upma Rava, curd, water, ginger-chilli paste, and salt into a thick batter and rest 15 minutes.',
      'Fold in fruit salt gently until airy and pour into a greased steaming tray.',
      'Steam for 15 minutes until a toothpick emerges clean.',
      'Cool slightly, cut into diamonds, and spoon sizzling mustard-sesame tempering evenly across the top.',
    ],
  },
  {
    id: 'butter-naan',
    title: 'Restaurant-Style Butter Naan',
    featuredOnHome: false,
    productSlug: 'maida-gold',
    productName: 'UJAS Gold Maida',
    prepTime: '45 mins',
    servings: '4 servings',
    summary: 'Pillow-soft, blistered tawa naan brushed with warm garlic butter.',
    imageCrop: 'object-[42%_58%]',
    ingredients: [
      '2 cups UJAS Gold Maida',
      '1/4 cup curd & 1/2 tsp baking powder',
      '1/2 tsp sugar, 1/2 tsp salt & 1 tbsp oil',
      'Warm milk or water to knead',
      'Butter & chopped coriander for brushing',
    ],
    steps: [
      'Whisk UJAS Gold Maida with baking powder, salt, and sugar; mix in curd and oil.',
      'Knead with warm milk into a soft, elastic dough and rest covered for 30 minutes.',
      'Roll into teardrop ovals, lightly moisten one side with water, and press onto a hot cast-iron tawa.',
      'Once bubbles form, invert the tawa carefully over flame to blister the top, then brush generously with butter.',
    ],
  },
];

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  linkedin: string;
  email: string;
  whatsapp?: string;
}

export const TEAM: TeamMember[] = [
  {
    name: 'Mrs. Ritaben H. Raviya',
    role: 'Director',
    initials: 'RR',
    linkedin: 'https://linkedin.com',
    email: 'info@araxxafoods.in',
  },
  {
    name: 'Mr. Hitesh Nathalal Raviya',
    role: 'Director',
    initials: 'HR',
    linkedin: 'https://linkedin.com',
    email: 'info@araxxafoods.in',
  },
  {
    name: 'Mr. Ajay Dave',
    role: 'General Manager',
    initials: 'AD',
    linkedin: 'https://linkedin.com',
    email: 'info@araxxafoods.in',
    whatsapp: 'https://wa.me/917201042999',
  },
];

export interface CertificateItem {
  id: string;
  title: string;
  authority: string;
  subtitle: string;
  referenceCode: string;
  dateNote: string;
  isPlaceholder?: boolean;
  details: string[];
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'incorporation',
    title: 'Certificate of Incorporation',
    authority: 'Ministry of Corporate Affairs — ROC Ahmedabad',
    subtitle: 'Government of India',
    referenceCode: 'CIN: U15122GJ2015PTC083697',
    dateNote: 'Incorporated: 29 June 2015 (Brand founded 2016)',
    details: [
      'Entity Name: ARAXXA FOODS PRIVATE LIMITED',
      'Registrar of Companies: Ahmedabad, Gujarat',
      'Corporate Identity Number: U15122GJ2015PTC083697',
      'Incorporation Date: 29 June 2015',
    ],
  },
  {
    id: 'gst',
    title: 'GST Registration Certificate',
    authority: 'Goods and Services Tax Network — Government of India',
    subtitle: 'Form GST REG-06',
    referenceCode: 'Legal Name: Araxxa Foods Private Limited',
    dateNote: 'Jurisdiction: Gujarat (Ahmedabad / Bavla)',
    details: [
      'Registered Legal Entity: Araxxa Foods Private Limited',
      'Principal Place of Business: Bavla, Ahmedabad, Gujarat',
      'Registration Status: Active — Verified Document Placeholder (GSTIN editable)',
    ],
  },
  {
    id: 'factory-license',
    title: 'Factory License',
    authority: 'Directorate of Industrial Safety & Health, Gujarat',
    subtitle: 'Government of Gujarat',
    referenceCode: 'Licensed Manufacturing Facility — Bavla, Ahmedabad',
    dateNote: 'Compliance Record (License No. editable)',
    details: [
      'Occupier / Facility: Araxxa Foods Private Limited',
      'Location: Bavla, Ahmedabad, Gujarat',
      'Scope: Wheat milling, processing, laboratory & warehouse operations',
    ],
  },
  {
    id: 'quality-cert',
    title: 'Quality / Management-System Certificate',
    authority: 'Editable Document Slot',
    subtitle: 'Upload your certificate',
    referenceCode: 'Placeholder Card — Ready for Client Asset',
    dateNote: 'Swap with verified ISO / FSSAI / quality certificate',
    isPlaceholder: true,
    details: [
      'Upload your certificate scan or verified registration number here.',
      'Designed as an editable placeholder — no unverified certification numbers displayed.',
    ],
  },
];

export const INFRASTRUCTURE_TILES = [
  {
    id: 'equipment',
    title: 'Latest Equipment',
    description:
      'Modern milling lines engineered for clean granulation, consistent extraction, and superior hygiene.',
    imageSource: 'hero' as const,
    cropClass: 'object-[70%_60%]',
    accent: 'from-[#4A0E1A]/90 via-[#4A0E1A]/45 to-transparent',
  },
  {
    id: 'warehouse',
    title: 'Warehouse & Storage',
    description:
      'Dedicated storage spaces for raw wheat grains and finished goods designed to preserve freshness.',
    imageSource: 'hero' as const,
    cropClass: 'object-[42%_65%]',
    accent: 'from-[#2E0710]/90 via-[#4A0E1A]/45 to-transparent',
  },
  {
    id: 'lab',
    title: 'In-house Lab & QC',
    description:
      'Dedicated quality assurance laboratory guided by food scientists and our Senior Processing Technologist.',
    imageSource: 'pack' as const,
    cropClass: 'object-[50%_38%]',
    accent: 'from-[#4A0E1A]/90 via-[#6B1426]/45 to-transparent',
  },
  {
    id: 'transport',
    title: 'In-house Transportation',
    description:
      'Efficient in-house logistics ensuring rapid, dependable bulk dispatch from our Bavla facility.',
    imageSource: 'hero' as const,
    cropClass: 'object-[80%_45%]',
    accent: 'from-[#2E0710]/90 via-[#4A0E1A]/45 to-transparent',
  },
];

export const QUALITY_PROMISES = [
  {
    id: 'grains',
    title: 'Carefully Sourced Grains',
    description: 'Meticulous wheat sourcing from trusted agricultural regions for natural richness and consistency.',
  },
  {
    id: 'hygienic',
    title: 'Hygienic Processing',
    description: 'Streamlined, clean production environments operating with modern milling equipment.',
  },
  {
    id: 'consistent',
    title: 'Consistent Quality',
    description: 'Monitored by our Senior Processing Technologist and in-house quality assurance laboratory.',
  },
  {
    id: 'no-additives',
    title: 'No Additives',
    description: 'Pure wheat derivatives milled naturally without artificial additives or shortcuts.',
  },
  {
    id: 'every-home',
    title: 'Made for Every Home',
    description: 'Trusted by households for everyday meals and by bulk buyers across food industries.',
  },
];

export const GRAIN_TO_PACK_STEPS = [
  {
    step: '01',
    title: 'Sourcing',
    detail: 'Careful selection of wheat grains aligned with the distinct needs of Atta, Maida, Sooji, and Rava.',
  },
  {
    step: '02',
    title: 'Cleaning',
    detail: 'Thorough multi-stage cleaning using latest equipment to ensure purity before milling begins.',
  },
  {
    step: '03',
    title: 'Milling',
    detail: 'Controlled processing under the supervision of our Senior Processing Technologist for uniform texture.',
  },
  {
    step: '04',
    title: 'In-house Lab & QC',
    detail: 'Quality verification inside our dedicated in-house assurance laboratory for purity and consistency.',
  },
  {
    step: '05',
    title: 'Packing',
    detail: 'Hygienic packaging across retail packs and heavy-duty bulk bags to lock in natural freshness.',
  },
  {
    step: '06',
    title: 'Storage & Transport',
    detail: 'Stored in our dedicated finished-goods warehouse and dispatched via efficient in-house transportation.',
  },
];

export interface JobListing {
  slug: string;
  title: string;
  type: string;
  location: string;
  department: string;
  salaryNote: string;
  experienceNote: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
  offers: string[];
}

export const JOBS: JobListing[] = [
  {
    slug: 'sales-executive',
    title: 'Sales Executive',
    type: 'Full-time',
    location: 'Bavla / Ahmedabad, Gujarat',
    department: 'Sales & Marketing',
    salaryNote: 'As per industry standards (editable)',
    experienceNote: 'As per industry standards (editable)',
    overview:
      'Join ARAXXA FOODS PVT. LTD. to expand the reach of UJAS Premium Quality wheat products across retail, distributor, and bulk B2B accounts in Gujarat and surrounding markets.',
    responsibilities: [
      'Generate new B2B and retail leads for flour, sooji, maida, and rava across assigned territories.',
      'Manage and strengthen relationships with distributors, dealers, and bulk buyers.',
      'Achieve monthly and quarterly volume and distribution sales targets.',
      'Conduct regular market visits, sampling follow-ups, and order coordination.',
      'Maintain strong customer relationships and ensure timely payment follow-up.',
      'Share structured market feedback, competitor insights, and sales reports with management.',
    ],
    requirements: [
      'Graduate preferred in any relevant discipline.',
      'Prior experience in FMCG, food products, or agri-commodity sales preferred.',
      'Strong interpersonal, negotiation, and communication skills.',
      'Good local-market knowledge across Ahmedabad, Bavla, and Gujarat trade networks.',
      'Fluency in Gujarati and Hindi (English working knowledge is an advantage).',
    ],
    offers: [
      'Opportunity to grow with an established wheat-milling brand (editable).',
      'Supportive leadership and structured sales territory exposure (editable).',
      'Competitive remuneration as per industry standards (editable).',
    ],
  },
];

export const HIRING_STEPS = [
  {
    step: '1',
    title: 'Talk To Us',
    description: 'First, understand what we need. Who we are and what skills we need.',
  },
  {
    step: '2',
    title: 'Prepare',
    description: 'Prepare yourselves to prove that you are the right candidate for us.',
  },
  {
    step: '3',
    title: 'Interview',
    description: 'Time to highlight what you have in your mind for us and how you have prepared.',
  },
  {
    step: '4',
    title: 'Get Hired',
    description: 'If we find you perfect against the required skill set, you will get hired.',
  },
];

export const CUSTOMERS = [
  { id: 'kravour', name: 'Kravour', tagline: 'Foods Pvt. Ltd.' },
  { id: 'hearty-mart', name: 'Hearty Mart', tagline: 'Faith | Hope | Development' },
  { id: 'ramdev', name: 'Ramdev', tagline: 'Since 1965' },
  { id: 'shareat', name: 'shareat', tagline: 'eat • love • enjoy!' },
  { id: 'roble', name: 'Roble', tagline: 'Love at first bite' },
];

export const WHY_ARAXXA_COPY =
  'We are the preferred supplier because of our uncompromising commitment to excellence. Our operations are guided by a Senior Processing Technologist who leads a team of exceptionally proficient and nationally recognized food scientists and quality experts. This collective expertise, combined with leading-edge processing methods, allows Araxxa Foods to consistently deliver the finest-quality flour with unparalleled freshness, purity, and consistency.';

export const COMPANY_INTRO_PORTFOLIO =
  'We are recognized as one of the foremost manufacturers, offering a comprehensive and high-quality product portfolio that includes Ujas Maida, Wheat Flour, Upma Rava, Tandoori Wheat Flour, Semolina Sooji, Delux Fiber Wheat Bran, and many other specialized wheat derivatives.';

export const ABOUT_PARAGRAPHS = {
  p1: 'ARAXXA FOODS PVT. LTD. stands as a prominent and well-established entity within the Indian agricultural and food processing sector. Since our inception in 2016, we have cultivated and leveraged extensive domain expertise in the meticulous sourcing, processing, and distribution of premium wheat derivatives. Our foundation is built upon a steadfast commitment to quality and operational excellence.',
  p2: 'Located strategically in Ahmedabad, Gujarat, a key hub for trade and commerce, we have become a trusted and leading supplier recognized for the unwavering quality and consistency of our product portfolio. Our specialization encompasses a comprehensive range of essential milling products, including superior-grade Sooji (Semolina) flour, high-quality Maida (Refined Wheat) flour, and versatile Rava (Coarse Semolina) flour.',
  p3: 'As a key market player, ARAXXA FOODS PVT. LTD. is dedicated to fostering strong, long-term B2B relationships. We invite bulk buyers, industrial food manufacturers, and large-scale distributors to partner with us and procure their necessary volumes of finest-quality Sooji, Maida, and Rava flour. Our clients benefit from competitive pricing, reliable logistics, and personalized customer service that ensures a seamless and efficient supply chain. Choose ARAXXA FOODS PVT. LTD. for products that set the benchmark for purity and performance.',
};

export const HOME_EXCELLENCE_PARAGRAPHS = {
  p1: 'ARAXXA FOODS PVT. LTD. has rapidly cultivated a strong market reputation since its establishment in 2016. We function as a trusted and leading supplier and trader specializing in a comprehensive portfolio of premium wheat derivatives, including Sooji Flour, Maida Flour, Rava Flour, and a diverse range of other essential milling products.',
  p2: 'Strategically headquartered in Ahmedabad, Gujarat, we are acknowledged as one of the key providers in the industry. Our operational philosophy is built upon a foundation of unwavering commitment to delivering consistent quality products and ensuring dependable, reliable service across all business engagements.',
  p3: 'Our core expertise lies in the high-volume bulk distribution of Sooji Flour, Maida Flour, and Rava Flour. We maintain and enforce superior quality standards and guarantee maximum client satisfaction by providing efficient supply solutions tailored to meet the specific requirements of our bulk buyers.',
};

export const BROCHURE_PAGES = [
  {
    pageNum: 1,
    eyebrow: 'CORPORATE PROFILE',
    title: 'UJAS — The Goodness of Every Grain',
    subtitle: 'A Brand by Araxxa Foods Private Limited',
    body: 'Established in 2016 in Ahmedabad, Gujarat, Araxxa Foods Pvt. Ltd. brings heritage purity and modern wheat milling together for everyday homes and bulk B2B partners.',
    highlights: ['Founded 2016 • Bavla, Ahmedabad', 'Bulk & Retail Wheat Essentials', 'Hygienic Modern Processing'],
  },
  {
    pageNum: 2,
    eyebrow: 'ABOUT ARAXXA FOODS',
    title: 'Built on Purity, Tradition & Trust',
    subtitle: 'Strategic Presence in Gujarat’s Trade Hub',
    body: 'Specializing in superior-grade Sooji (Semolina) flour, Gold & Bakery Maida, versatile Upma Rava, Chakki Fresh Atta, and Delux Fiber Wheat Bran.',
    highlights: ['Senior Processing Technologist Led', 'Reliable Supply Chain & Logistics', 'Long-Term B2B Relationships'],
  },
  {
    pageNum: 3,
    eyebrow: 'PRODUCT PORTFOLIO',
    title: '8 Signature Wheat Essentials',
    subtitle: 'Retail Convenience & High-Volume Bulk Packs',
    body: 'Chakki Fresh Atta • Gold Maida • Bakery Maida • Sooji (Bold & Durum) • Upma Rava • R Atta / Panipuri Atta • High Fiber & Tandoori Atta • Delux Fiber Wheat Bran.',
    highlights: ['500 gm to 50 Kg Pack Range', 'No Additives • Clean Milling', 'Consistent Culinary Results'],
  },
  {
    pageNum: 4,
    eyebrow: 'INFRASTRUCTURE',
    title: 'Expansive Bavla Facility',
    subtitle: 'Integrated Milling, Storage & Dispatch',
    body: 'Our Bavla, Ahmedabad, Gujarat campus houses latest milling equipment, raw & finished-goods warehouses, an in-house quality assurance lab, streamlined production, and dedicated in-house transportation.',
    highlights: ['Latest Equipment', 'Dedicated Raw & Finished Warehouses', 'In-house Transportation Fleet'],
  },
  {
    pageNum: 5,
    eyebrow: 'THE UJAS QUALITY PROMISE',
    title: 'Precision from Grain to Pack',
    subtitle: 'Five Pillars of Uncompromising Care',
    body: 'Carefully Sourced Grains • Hygienic Processing • Consistent Quality • No Additives • Made for Every Home — supported by dedicated in-house QC.',
    highlights: ['In-house Lab & QC', 'Nationally Recognized Food Experts', 'Export-Ready Packaging Support'],
  },
  {
    pageNum: 6,
    eyebrow: 'CONNECT WITH US',
    title: 'Partner With Araxxa Foods',
    subtitle: 'Distributors • Bulk Buyers • Export Enquiries',
    body: 'Bavla, Ahmedabad, Gujarat, India.',
    highlights: ['Phone: +91 720 104 2999', 'Email: info@araxxafoods.in', 'Contact: contact@araxxafoods.in'],
  },
];

export const SEARCHABLE_PAGES = [
  { title: 'Home', path: '#/home', subtitle: 'UJAS Premium Quality — The Goodness of Every Grain' },
  { title: 'Our Story (About Us)', path: '#/about', subtitle: 'Araxxa Foods Pvt. Ltd. — Established 2016 in Ahmedabad' },
  { title: 'Our Team', path: '#/team', subtitle: 'Directors & Leadership at Araxxa Foods' },
  { title: 'Recognition & Certifications', path: '#/recognition', subtitle: 'Incorporation, GST, Factory License & Compliance' },
  { title: 'Infrastructure', path: '#/infrastructure', subtitle: 'Latest Equipment, Warehouse, In-house Lab & Transport' },
  { title: 'All Products', path: '#/products', subtitle: 'Browse all 8 wheat flour, semolina, rava & bran products' },
  { title: 'Recipes', path: '#/recipes', subtitle: 'Soft Rotis, Golden Puris, Sooji Halwa, Upma, Dhokla & Naan' },
  { title: 'Quality', path: '#/quality', subtitle: 'The UJAS Quality Promise & 6-Step Grain to Pack Process' },
  { title: 'Export', path: '#/export', subtitle: 'International wheat product supply & export enquiries' },
  { title: 'Brochure', path: '#/brochure', subtitle: 'Interactive 3D flip-book & corporate brochure download' },
  { title: 'Career', path: '#/career', subtitle: 'Current openings & hiring process at Araxxa Foods' },
  { title: 'Sales Executive Job', path: '#/career/sales-executive', subtitle: 'Full-time • Bavla / Ahmedabad, Gujarat' },
  { title: 'Contact Us', path: '#/contact', subtitle: 'Visit Bavla facility, phone numbers & enquiry form' },
  { title: 'Privacy Policy', path: '#/privacy', subtitle: 'Privacy & data handling information' },
  { title: 'Terms & Conditions', path: '#/terms', subtitle: 'Website usage terms and policies' },
];
