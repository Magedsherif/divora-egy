export type Lang = 'ar' | 'en';

export type CategoryId =
  | 'all'
  | 'hoodies'
  | 'jackets'
  | 'knitwear'
  | 'bottoms'
  | 'accessories';

export interface ProductColor {
  nameAr: string;
  nameEn: string;
  hex: string;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  brand: string;
  brandHandle?: string;
  category: Exclude<CategoryId, 'all'>;
  priceEGP: number;
  originalPriceEGP?: number;
  badge?: 'NEW DROP' | '20% SALE' | 'BUY 2 GET 1' | 'LIMITED';
  image: string;
  sizes: string[];
  colors: ProductColor[];
  descriptionAr: string;
  descriptionEn: string;
  featured?: boolean;
  fitAr: string;
  fitEn: string;
}

export interface LocalBrand {
  id: string;
  name: string;
  handle: string;
  taglineAr: string;
  taglineEn: string;
  categoryAr: string;
  categoryEn: string;
  accent: string;
  featuredImage: string;
  dropLabel: string;
}

export interface ReelItem {
  id: string;
  url: string;
  caption: string;
  collab?: string;
  date: string;
  likes: number;
  comments: number;
  image: string;
  tagAr: string;
  tagEn: string;
}

export const BRAND_INFO = {
  name: 'DIVORA',
  handle: '@divora.egy',
  instagramUrl: 'https://www.instagram.com/divora.egy',
  slogan: 'WE MAKE YOUR MOVE ⚡',
  subtitleEn: 'Local Brands • Showroom • New Drops',
  subtitleAr: 'أقوى البراندات المحلية • شوروم دمياط الجديدة • كولكشنات حصرية',
  locationEn: 'New Damietta • Elbishbishy Street',
  locationAr: 'دمياط الجديدة — شارع البشبيشي',
  followers: '1,688+',
  postsCount: '72+',
  brandsCount: '6+',
};

export const LOCAL_BRANDS: LocalBrand[] = [
  {
    id: 'HEX',
    name: 'HEX',
    handle: '@hex.egy',
    taglineAr: 'أطقم فليس أوفر سايز بخامات تقيلة وتفصيل عصري',
    taglineEn: 'Heavyweight oversized fleece hoodies & matching sweatsuits',
    categoryAr: 'هوديز وسويتس',
    categoryEn: 'Fleece & Sets',
    accent: '#9333EA',
    featuredImage: '/images/hex-hoodie.jpg',
    dropLabel: 'HEX COLLECTION',
  },
  {
    id: 'STAR9',
    name: 'STAR9',
    handle: '@star9.eg',
    taglineAr: 'ستريت وير ليلي بطابع جريء وكارجو واسع',
    taglineEn: 'Bold nighttime street silhouettes & wide-leg cargos',
    categoryAr: 'ستريت وير',
    categoryEn: 'Night Streetwear',
    accent: '#EF4444',
    featuredImage: '/images/star9-drop.jpg',
    dropLabel: 'AVAILABLE NOW',
  },
  {
    id: 'COMMONS',
    name: 'COMMONS',
    handle: '@commons.eg',
    taglineAr: 'تريكو وبولو مخطط بلمسة فينتاج عصرية',
    taglineEn: 'Striped heavyweight knitwear & modern vintage polos',
    categoryAr: 'تريكو وبولو',
    categoryEn: 'Knitwear & Polos',
    accent: '#EC4899',
    featuredImage: '/images/commons-knit.jpg',
    dropLabel: 'NEW ARRIVAL',
  },
  {
    id: 'RAINDEER',
    name: 'RAINDEER',
    handle: '@raindeer_eg',
    taglineAr: 'جواكت جلد وفلايت جاكيتس بقصة مثالية',
    taglineEn: 'Statement leather flight jackets & crisp boxy layering',
    categoryAr: 'جواكت جلد',
    categoryEn: 'Outerwear',
    accent: '#A855F7',
    featuredImage: '/images/raindeer-jacket.jpg',
    dropLabel: 'RAINDEER FITS',
  },
  {
    id: 'SHINE',
    name: 'SHINE',
    handle: '@shine.egy2',
    taglineAr: 'خواتم وأساور ستانلس بلمعة فخمة تكمل أي طقم',
    taglineEn: 'Gold-tone statement rings & chain bracelets built to elevate',
    categoryAr: 'إكسسوارات',
    categoryEn: 'Accessories',
    accent: '#F59E0B',
    featuredImage: '/images/shine-accessories.jpg',
    dropLabel: 'ACCESSORIES',
  },
  {
    id: 'DIVORA',
    name: 'DIVORA',
    handle: '@divora.egy',
    taglineAr: 'اختيارات ديفورا الخاصة — قطع حريمي ورجالي مختارة بعناية',
    taglineEn: 'Curated showroom essentials & women’s cropped flight fits',
    categoryAr: 'شوروم ديفورا',
    categoryEn: 'Showroom Edit',
    accent: '#8B5CF6',
    featuredImage: '/images/womens-bomber.jpg',
    dropLabel: 'SHOWROOM EDIT',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'hex-charcoal-set',
    nameAr: 'هودي هيكس فليس أوفر سايز — فحمي',
    nameEn: 'HEX Oversized Fleece Hoodie — Charcoal',
    brand: 'HEX',
    category: 'hoodies',
    priceEGP: 1150,
    originalPriceEGP: 1440,
    badge: '20% SALE',
    image: '/images/hex-hoodie.jpg',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { nameAr: 'أسود فحمي', nameEn: 'Charcoal Black', hex: '#141418' },
      { nameAr: 'عنابي', nameEn: 'Maroon', hex: '#581C2F' },
      { nameAr: 'زيتوني', nameEn: 'Sage Olive', hex: '#5E6B52' },
      { nameAr: 'كحلي', nameEn: 'Navy', hex: '#1E293B' },
    ],
    descriptionAr:
      'قطن فليس تقيل ٤٢٠ جرام مبطن من الداخل، قصة أوفر سايز مظبوطة للأجواء الشتوية ومناسب للجنسين.',
    descriptionEn:
      '420gsm heavyweight brushed fleece with structured drop-shoulder boxy drape. Unisex showroom bestseller.',
    featured: true,
    fitAr: 'أوفر سايز — Unisex',
    fitEn: 'Boxy Oversized — Unisex',
  },
  {
    id: 'raindeer-leather-flight',
    nameAr: 'جاكيت جلد راين دير فلايت — أسود',
    nameEn: 'RAINDEER Matte Leather Flight Jacket',
    brand: 'RAINDEER',
    brandHandle: '@raindeer_eg',
    category: 'jackets',
    priceEGP: 2350,
    badge: 'NEW DROP',
    image: '/images/raindeer-jacket.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [{ nameAr: 'أسود مطفي', nameEn: 'Matte Black', hex: '#0F0F12' }],
    descriptionAr:
      'جاكيت جلد فاخر بتفصيل ياقة كلاسيكي وسحاب معدني تقيل، مثالي مع تيشيرت أبيض وبنطلون باجي.',
    descriptionEn:
      'Premium matte faux-leather flight jacket with structured collar, heavy metal hardware, and cropped boxy silhouette.',
    featured: true,
    fitAr: 'بوكسي فيت — Boxy Fit',
    fitEn: 'Structured Boxy Fit',
  },
  {
    id: 'commons-striped-polo',
    nameAr: 'بولو تريكو كومنز مخطط — عنابي وكريمي',
    nameEn: 'COMMONS Ripped Striped Knit Polo',
    brand: 'COMMONS',
    category: 'knitwear',
    priceEGP: 890,
    badge: 'BUY 2 GET 1',
    image: '/images/commons-knit.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { nameAr: 'عنابي × كريمي', nameEn: 'Burgundy / Cream', hex: '#6B1D2F' },
      { nameAr: 'سماوي × أصفر', nameEn: 'Sky / Pastel', hex: '#60A5FA' },
      { nameAr: 'أسود سادة', nameEn: 'Jet Black', hex: '#111115' },
    ],
    descriptionAr:
      'تريكو خريفي/شتوي محبوك بدقة ومشمول في عرض الأصدقاء (اشتري قطعتين واحصل على الثالثة مجاناً).',
    descriptionEn:
      'Textured knit polo sweater eligible for the DIVORA Friends Offer — Buy 2 Get 1 Free inside the showroom or online.',
    featured: true,
    fitAr: 'ريلاكسد فيت — Relaxed',
    fitEn: 'Relaxed Knit Drape',
  },
  {
    id: 'star9-night-hoodie',
    nameAr: 'هودي ستار ٩ جرافيك نايت دروب',
    nameEn: 'STAR9 Night Drop Graphic Hoodie',
    brand: 'STAR9',
    category: 'hoodies',
    priceEGP: 1290,
    badge: 'NEW DROP',
    image: '/images/star9-drop.jpg',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { nameAr: 'أسود نايت', nameEn: 'Night Black', hex: '#09090B' },
      { nameAr: 'رمادي داكن', nameEn: 'Dark Slate', hex: '#334155' },
    ],
    descriptionAr:
      'أحدث دروب من براند STAR9 متاح حصرياً في ديفورا دمياط الجديدة بطباعة بارزة وخامة قطنية فاخرة.',
    descriptionEn:
      'Signature STAR9 collection drop featuring puff-print streetwear graphics and double-lined hood.',
    featured: true,
    fitAr: 'أوفر سايز — Oversized',
    fitEn: 'Drop-Shoulder Oversized',
  },
  {
    id: 'divora-womens-bomber',
    nameAr: 'جاكيت بومبر كروبد حريمي — ديفورا',
    nameEn: 'DIVORA Cropped Flight Bomber Jacket',
    brand: 'DIVORA',
    brandHandle: '@hvvmsss',
    category: 'jackets',
    priceEGP: 1650,
    originalPriceEGP: 2050,
    badge: '20% SALE',
    image: '/images/womens-bomber.jpg',
    sizes: ['S', 'M', 'L'],
    colors: [{ nameAr: 'أسود', nameEn: 'Obsidian Black', hex: '#121216' }],
    descriptionAr:
      'جاكيت بومبر حريمي بقصة كروبد عصرية وتفصيل جيوب أمامية، الإطلالة اللي مكنتش تعرفي إنك محتاجاها.',
    descriptionEn:
      'Cropped women’s utility bomber jacket featured in our showroom lookbook—clean silhouette with structured sleeves.',
    featured: true,
    fitAr: 'كروبد فيت — Cropped Fit',
    fitEn: 'Cropped Street Fit',
  },
  {
    id: 'shine-gold-pack',
    nameAr: 'مجموعة خواتم وأساور شاين الذهبية',
    nameEn: 'SHINE Gold Signet & Chain Bracelet Set',
    brand: 'SHINE',
    brandHandle: '@shine.egy2',
    category: 'accessories',
    priceEGP: 450,
    badge: 'LIMITED',
    image: '/images/shine-accessories.jpg',
    sizes: ['One Size'],
    colors: [{ nameAr: 'ذهبي مطلي', nameEn: 'Gold Tone', hex: '#D4AF37' }],
    descriptionAr:
      'إكسسوارات شاين المقاومة للصدأ بتفصيل خواتم وسلاسل يد فخمة تكمل أي أوتفيت.',
    descriptionEn:
      'Tarnish-resistant gold-tone signet rings & Cuban link chain bracelets curated with @shine.egy2.',
    featured: true,
    fitAr: 'مقاس موحد قابل للتعديل',
    fitEn: 'Adjustable One Size',
  },
  {
    id: 'hex-fleece-sweatpants',
    nameAr: 'بنطلون سويت بانتس هيكس وايد ليج',
    nameEn: 'HEX Heavyweight Wide-Leg Sweatpants',
    brand: 'HEX',
    category: 'bottoms',
    priceEGP: 880,
    originalPriceEGP: 1100,
    badge: '20% SALE',
    image: '/images/hex-hoodie.jpg',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { nameAr: 'أسود فحمي', nameEn: 'Charcoal', hex: '#141418' },
      { nameAr: 'رمادي هيذر', nameEn: 'Heather Grey', hex: '#6B7280' },
      { nameAr: 'كحلي', nameEn: 'Navy', hex: '#1E293B' },
    ],
    descriptionAr:
      'بنطلون فليس عريض بخصر مطاطي ورباط داخلي، مثالي للتنسيق مع هودي هيكس أو جاكيت بومبر.',
    descriptionEn:
      'Wide-leg heavyweight fleece sweatpants with deep pockets and relaxed drape.',
    fitAr: 'وايد ليج — Wide Leg',
    fitEn: 'Wide-Leg Relaxed',
  },
  {
    id: 'star9-night-cargo',
    nameAr: 'بنطلون كارجو ستار ٩ متعدد الجيوب',
    nameEn: 'STAR9 Utility Wide Cargo Pants',
    brand: 'STAR9',
    category: 'bottoms',
    priceEGP: 1120,
    badge: 'NEW DROP',
    image: '/images/star9-drop.jpg',
    sizes: ['30', '32', '34', '36'],
    colors: [{ nameAr: 'أسود ستريت', nameEn: 'Street Black', hex: '#0D0D10' }],
    descriptionAr:
      'كارجو واسع بجيب جانبي عميق وقصة ستريت وير أصلية مناسبة للحركة اليومية.',
    descriptionEn:
      'Multi-pocket utility wide-leg cargo pants engineered for late-night street movement.',
    fitAr: 'باجي واسع — Baggy Fit',
    fitEn: 'Baggy Utility Fit',
  },
  {
    id: 'raindeer-baggy-denim',
    nameAr: 'جينز باجي راين دير لايت ووش',
    nameEn: 'RAINDEER Light-Wash Baggy Denim',
    brand: 'RAINDEER',
    brandHandle: '@raindeer_eg',
    category: 'bottoms',
    priceEGP: 1090,
    image: '/images/raindeer-jacket.jpg',
    sizes: ['30', '32', '34', '36'],
    colors: [
      { nameAr: 'أزرق فاتح مغسول', nameEn: 'Light Wash', hex: '#64748B' },
      { nameAr: 'أسود مغسول', nameEn: 'Washed Black', hex: '#1F2937' },
    ],
    descriptionAr:
      'بنطلون جينز باجي بقصة مريحة على الحذاء وغسيل عصري يتماشى مع جواكت الجلد والهوديز.',
    descriptionEn:
      'Vintage light-wash baggy denim with full shoe-stack drape and heavy 13oz cotton twill.',
    fitAr: 'باجي دنيم — Baggy',
    fitEn: 'Relaxed Baggy Denim',
  },
  {
    id: 'commons-heavy-knit',
    nameAr: 'سويتر تريكو كومنز أبيض وأسود',
    nameEn: 'COMMONS Monochrome Textured Sweater',
    brand: 'COMMONS',
    category: 'knitwear',
    priceEGP: 950,
    badge: 'BUY 2 GET 1',
    image: '/images/commons-knit.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { nameAr: 'أوف وايت', nameEn: 'Off White', hex: '#E5E7EB' },
      { nameAr: 'عنابي', nameEn: 'Burgundy', hex: '#6B1D2F' },
    ],
    descriptionAr:
      'سويتر تريكو محبوك بتفاصيل مضلعة ناعمة ومغطى بعرض الأصدقاء Buy 2 Get 1 Free.',
    descriptionEn:
      'Heavy-gauge textured knit pullover included in our Buy 2 Get 1 Free Friends Offer.',
    fitAr: 'ريلاكسد — Relaxed',
    fitEn: 'Relaxed Knit Fit',
  },
  {
    id: 'divora-mirror-hoodie',
    nameAr: 'هودي ديفورا إل إي دي ميرور إديشن',
    nameEn: 'DIVORA Showroom Signature Hoodie',
    brand: 'DIVORA',
    category: 'hoodies',
    priceEGP: 1080,
    originalPriceEGP: 1350,
    badge: '20% SALE',
    image: '/images/hero-showroom.jpg',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { nameAr: 'أسود × بنفسجي', nameEn: 'Black / Violet', hex: '#9333EA' },
      { nameAr: 'موكا بني', nameEn: 'Mocha', hex: '#6B4F3B' },
    ],
    descriptionAr:
      'الإصدار الخاص بالشوروم مع لمسة ديفورا البنفسجية الأيقونية وخامة تقيلة فائقة النعومة.',
    descriptionEn:
      'Limited showroom signature hoodie featuring subtle violet embroidery and ultra-soft fleece interior.',
    fitAr: 'أوفر سايز — Oversized',
    fitEn: 'Oversized Signature Fit',
  },
  {
    id: 'shine-cuban-chain',
    nameAr: 'أسورة كيوبيان شاين الفاخرة',
    nameEn: 'SHINE Heavy Cuban Wrist Chain',
    brand: 'SHINE',
    brandHandle: '@shine.egy2',
    category: 'accessories',
    priceEGP: 320,
    badge: 'NEW DROP',
    image: '/images/shine-accessories.jpg',
    sizes: ['One Size'],
    colors: [{ nameAr: 'ذهبي', nameEn: 'Gold', hex: '#D4AF37' }],
    descriptionAr:
      'أسورة كيوبيان عريضة بقفل أمان محكم ولمعان يدوم طويلاً.',
    descriptionEn:
      'Chunky Cuban link wrist chain with secure box clasp—daily streetwear armor.',
    fitAr: 'مقاس موحد ٢٠ سم',
    fitEn: '20cm Standard Fit',
  },
];

export const REELS_SHOWCASE: ReelItem[] = [
  {
    id: 'DgNsSlSt54y',
    url: 'https://www.instagram.com/divora.egy/reel/DgNsSlSt54y/',
    caption: 'Accessories that complete your look ♥️',
    collab: '@shine.egy2',
    date: 'Nov 26, 2026',
    likes: 13,
    comments: 14,
    image: '/images/shine-accessories.jpg',
    tagAr: 'إكسسوارات شاين',
    tagEn: 'SHINE Collab',
  },
  {
    id: 'DgLDedbtc54',
    url: 'https://www.instagram.com/divora.egy/reel/DgLDedbtc54/',
    caption: 'The looks you didn’t know you needed 🤍',
    collab: '@hvvmsss',
    date: 'Nov 25, 2026',
    likes: 37,
    comments: 19,
    image: '/images/womens-bomber.jpg',
    tagAr: 'ستريت حريمي',
    tagEn: 'Womenswear Edit',
  },
  {
    id: 'DgF_Wrzt-vI',
    url: 'https://www.instagram.com/divora.egy/reel/DgF_Wrzt-vI/',
    caption: 'Hex collection in Divora',
    collab: 'HEX Official',
    date: 'Nov 23, 2026',
    likes: 48,
    comments: 17,
    image: '/images/hex-hoodie.jpg',
    tagAr: 'كولكشن هيكس',
    tagEn: 'HEX Drop',
  },
  {
    id: 'DgA9QWANQC0',
    url: 'https://www.instagram.com/divora.egy/reel/DgA9QWANQC0/',
    caption: 'Buy 2 Get 1 free from ripped polos Friends offer 🫂',
    collab: '@lili_hashem31',
    date: 'Nov 21, 2026',
    likes: 136,
    comments: 30,
    image: '/images/commons-knit.jpg',
    tagAr: 'عرض الأصدقاء',
    tagEn: 'Friends Offer',
  },
  {
    id: 'Df7piU8tJVM',
    url: 'https://www.instagram.com/divora.egy/reel/Df7piU8tJVM/',
    caption: 'Raindeer Fits Now Available 🔥🔥🔥',
    collab: '@raindeer_eg',
    date: 'Nov 19, 2026',
    likes: 47,
    comments: 15,
    image: '/images/raindeer-jacket.jpg',
    tagAr: 'راين دير',
    tagEn: 'Raindeer Fits',
  },
  {
    id: 'DfxZJW2N83_',
    url: 'https://www.instagram.com/divora.egy/reel/DfxZJW2N83_/',
    caption: 'Star9 Collection Available Now in Divora 🔥🔥',
    collab: 'STAR9',
    date: 'Nov 15, 2026',
    likes: 84,
    comments: 27,
    image: '/images/star9-drop.jpg',
    tagAr: 'كولكشن ستار ٩',
    tagEn: 'STAR9 Drop',
  },
];

export const TRANSLATIONS = {
  ar: {
    nav: {
      drops: 'أحدث القطع',
      brands: 'البراندات',
      offers: 'العروض',
      builder: 'صمّم طقمك',
      reels: 'ريلز ديفورا',
      showroom: 'الشوروم',
      cart: 'السلة',
      wishlist: 'المفضلة',
    },
    hero: {
      badge: 'دمياط الجديدة — شارع البشبيشي',
      headlineTop: 'أقوى شوروم',
      headlineAccent: 'لوكال براندز',
      headlineBottom: 'في دمياط الجديدة',
      subheadline:
        'تجمع ديفورا أجرأ براندات الستريت وير المصرية في مكان واحد: HEX، STAR9، COMMONS، RAINDEER، وSHINE. خامات تقيلة، قصّات أوفر سايز، وتجربة تسوق ملهاش مثيل.',
      ctaPrimary: 'استكشف أحدث الدروبس',
      ctaSecondary: 'صمّم طقمك بخصم ١٠٪',
      statFollowers: 'متابع على إنستغرام',
      statDrops: 'دروب ومنشور',
      statBrands: 'براندات محلية حصرية',
      lookCardBadge: 'الأكثر مبيعاً في الشوروم',
      lookCardTitle: 'كولكشن هيكس الشتوي',
      lookCardCta: 'عرض القطع',
    },
    brands: {
      eyebrow: 'CURATED LOCAL BRANDS',
      title: 'براندات محلية تحت سقف واحد',
      subtitle:
        'اضغط على أي براند لاستعراض قطعه الحصرية في كتالوج ديفورا فوراً.',
      viewAll: 'عرض كل البراندات',
      exploreBrand: 'تصفح القطع',
    },
    catalog: {
      eyebrow: 'THE SHOWROOM DROPS',
      title: 'كتالوج ديفورا الحصري',
      subtitle:
        'اختر المقاس واللون وأضف للسلة — توصيل سريع داخل دمياط الجديدة ودمياط وجميع المحافظات أو استلام مباشر من الشوروم.',
      searchPlaceholder: 'ابحث عن هودي، جاكيت، HEX، STAR9...',
      sortFeatured: 'الأكثر تميزاً',
      sortPriceAsc: 'السعر: من الأقل للأعلى',
      sortPriceDesc: 'السعر: من الأعلى للأقل',
      allBrands: 'كل البراندات',
      categories: {
        all: 'الكل',
        hoodies: 'هوديز',
        jackets: 'جواكت',
        knitwear: 'تريكو وبولو',
        bottoms: 'بناطيل',
        accessories: 'إكسسوارات',
      },
      quickAdd: 'أضف للسلة',
      quickView: 'التفاصيل والمقاسات',
      sizeGuide: 'دليل المقاسات',
      selectSize: 'اختر المقاس',
      egp: 'ج.م',
      noResults: 'لا توجد قطع مطابقة لبحثك حالياً — جرب تصفية أخرى.',
      resetFilters: 'إعادة ضبط الفلاتر',
    },
    offers: {
      eyebrow: 'LIVE SHOWROOM PROMOS',
      title: 'عروض ديفورا الحصرية',
      subtitle:
        'انسخ كود الخصم وفعّله في السلة بضغطة واحدة — نفس عروض إنستغرام الحقيقية الآن أونلاين.',
      friendsTitle: 'عرض الأصدقاء — اشتري ٢ وخد الـ ٣ مجاناً',
      friendsDesc:
        'على تريكو وبولو COMMONS المخطط! اعزم صاحبك أو نوّع في ألوانك واستفيد بالقطعة الثالثة هدية.',
      saleTitle: 'خصم ٢٠٪ على مختارات الشوروم',
      saleDesc:
        'خصم فوري ٢٠٪ على هوديز HEX، البومبر الحريمي، وتشكيلة مختارة من الشوروم لفترة محدودة.',
      copyAndApply: 'تفعيل الكود في السلة',
      copied: 'تم النسخ والتفعيل!',
      endsIn: 'ينتهي العرض خلال',
    },
    builder: {
      eyebrow: 'INTERACTIVE FIT STUDIO',
      title: 'صمّم طقمك الكامل — ووفر ١٠٪',
      subtitle:
        'ركّب إطلالتك من ٣ قطع (قطعة علوية + بنطلون + إكسسوار) وشاهد التناسق الفوري قبل الشراء.',
      stepTop: '١. القطعة العلوية / الجاكيت',
      stepBottom: '٢. البنطلون / الكارجو',
      stepAcc: '٣. الإكسسوار المكمل',
      bundleSummary: 'ملخص الطقم الكامل',
      bundleDiscount: 'خصم تنسيق الطقم (١٠٪)',
      totalAfter: 'الإجمالي بعد الخصم',
      addBundle: 'أضف الطقم بالكامل للسلة',
      addedBundle: 'تمت إضافة الطقم للسلة!',
    },
    reels: {
      eyebrow: '@DIVORA.EGY LIVE FEED',
      title: 'أحدث ريلز ديفورا على إنستغرام',
      subtitle:
        'شاهد أحدث الكولكشنات والتعاونات مع صناع المحتوى والبراندات المصرية مباشرة.',
      watchReel: 'شاهد الريل على إنستغرام',
      followUs: 'تابع @divora.egy',
    },
    showroom: {
      eyebrow: 'VISIT THE SHOWROOM',
      title: 'زورنا في شوروم دمياط الجديدة',
      subtitle:
        'جرب الخامات بنفسك أمام مراية ديفورا المضيئة في قلب شارع البشبيشي — دمياط الجديدة.',
      addressLabel: 'العنوان',
      addressValue: 'دمياط الجديدة — شارع البشبيشي',
      hoursLabel: 'مواعيد العمل',
      hoursValue: 'يومياً من ٢:٠٠ ظهراً حتى ١٢:٠٠ منتصف الليل',
      shippingLabel: 'التوصيل السريع',
      shippingValue: 'توصيل نفس اليوم داخل دمياط الجديدة ودمياط • ٢-٤ أيام لكل مصر',
      dmBtn: 'راسلنا على إنستغرام DM',
      mapBtn: 'افتح الموقع على الخريطة',
      feature1: 'مراية LED للتصوير والقياس',
      feature2: 'استبدال واسترجاع سهل',
      feature3: 'أكثر من ٦ براندات محلية أصلية',
    },
    cart: {
      title: 'حقيبة التسوق',
      wishlistTitle: 'المفضلة',
      emptyCart: 'سلتك فارغة حالياً — استكشف أحدث الدروبس!',
      emptyWishlist: 'لم تضف أي قطع للمفضلة بعد.',
      promoPlaceholder: 'كود الخصم (DIVORA20 أو FRIENDS3)',
      apply: 'تطبيق',
      shippingZone: 'منطقة التوصيل',
      zones: {
        pickup: 'استلام من شوروم شارع البشبيشي (مجاناً)',
        newDamietta: 'دمياط الجديدة — توصيل نفس اليوم (٤٠ ج.م)',
        damietta: 'مدينة دمياط / رأس البر (٦٠ ج.م)',
        egypt: 'باقي محافظات مصر (٩٠ ج.م)',
      },
      subtotal: 'المجموع الفرعي',
      discount: 'الخصم',
      shipping: 'الشحن',
      total: 'الإجمالي النهائي',
      checkoutBtn: 'إتمام الطلب الآن',
      checkoutTitle: 'بيانات استلام الطلب',
      fullName: 'الاسم بالكامل',
      phone: 'رقم الموبايل / واتساب',
      address: 'العنوان بالتفصيل',
      paymentMethod: 'طريقة الدفع',
      cod: 'الدفع عند الاستلام',
      instapay: 'إنستا باي (InstaPay)',
      vodafone: 'فودافون كاش',
      confirmOrder: 'تأكيد الطلب وإصدار الفاتورة',
      orderSuccessTitle: 'تم تسجيل طلبك بنجاح! ⚡',
      orderSuccessDesc:
        'احتفظ برقم الطلب التالي أو انسخ الملخص وأرسله لرسائل @divora.egy لتأكيد الشحن الفوري.',
      copyOrder: 'نسخ تفاصيل الطلب',
      sendToIg: 'إرسال لـ @divora.egy على إنستغرام',
      backToShop: 'العودة للتسوق',
    },
    footer: {
      tagline: 'أول وأقوى وجهة للبراندات المحلية والستريت وير في دمياط الجديدة.',
      rights: 'جميع الحقوق محفوظة © 2026 DIVORA EGY — دمياط الجديدة، شارع البشبيشي.',
    },
  },
  en: {
    nav: {
      drops: 'Drops',
      brands: 'Brands',
      offers: 'Offers',
      builder: 'Fit Builder',
      reels: 'Reels',
      showroom: 'Showroom',
      cart: 'Bag',
      wishlist: 'Saved',
    },
    hero: {
      badge: 'New Damietta • Elbishbishy Street',
      headlineTop: 'DAMIETTA’S',
      headlineAccent: 'PREMIER LOCAL',
      headlineBottom: 'STREETWEAR SHOWROOM',
      subheadline:
        'DIVORA curates Egypt’s sharpest local streetwear labels under one roof: HEX, STAR9, COMMONS, RAINDEER, and SHINE. Heavyweight fabrics, boxy silhouettes, zero compromises.',
      ctaPrimary: 'Explore Latest Drops',
      ctaSecondary: 'Build Your Fit (10% Off)',
      statFollowers: 'Instagram Community',
      statDrops: 'Showroom Drops',
      statBrands: 'Curated Local Brands',
      lookCardBadge: 'Showroom Bestseller',
      lookCardTitle: 'HEX Heavyweight Drop',
      lookCardCta: 'Shop Drop',
    },
    brands: {
      eyebrow: 'CURATED LOCAL BRANDS',
      title: 'Local Powerhouses Under One Roof',
      subtitle:
        'Click any brand card to instantly filter its exclusive drops inside our catalog.',
      viewAll: 'All Brands',
      exploreBrand: 'View Drops',
    },
    catalog: {
      eyebrow: 'THE SHOWROOM DROPS',
      title: 'DIVORA Curated Catalog',
      subtitle:
        'Pick your fit and color, add to bag, or reserve for instant try-on at our New Damietta showroom.',
      searchPlaceholder: 'Search hoodies, leather jackets, HEX, STAR9...',
      sortFeatured: 'Featured Drops',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      allBrands: 'All Brands',
      categories: {
        all: 'All',
        hoodies: 'Hoodies',
        jackets: 'Jackets',
        knitwear: 'Knitwear',
        bottoms: 'Bottoms',
        accessories: 'Accessories',
      },
      quickAdd: 'Add to Bag',
      quickView: 'Quick View & Size',
      sizeGuide: 'Size Guide',
      selectSize: 'Select Size',
      egp: 'EGP',
      noResults: 'No drops match your current filter—try clearing your search.',
      resetFilters: 'Reset Filters',
    },
    offers: {
      eyebrow: 'LIVE SHOWROOM PROMOS',
      title: 'Exclusive DIVORA Offers',
      subtitle:
        'One-click copy & apply straight to your bag—live showroom deals synced with @divora.egy.',
      friendsTitle: 'Friends Offer — Buy 2 Get 1 Free',
      friendsDesc:
        'Valid on COMMONS striped knitwear & ripped polos. Bring a friend or stack your rotation.',
      saleTitle: '20% OFF Showroom Selection',
      saleDesc:
        'Instant 20% off selected HEX fleece hoodies, women’s bombers, and showroom racks.',
      copyAndApply: 'Apply Code to Bag',
      copied: 'Copied & Applied!',
      endsIn: 'Drop Window Ends In',
    },
    builder: {
      eyebrow: 'INTERACTIVE FIT STUDIO',
      title: 'Build Your Full Fit — Save 10%',
      subtitle:
        'Mix & match a Top/Jacket, Bottom, and Accessory to unlock an automatic 10% bundle discount.',
      stepTop: '1. Select Top / Outerwear',
      stepBottom: '2. Select Bottom / Cargo',
      stepAcc: '3. Select Finishing Accessory',
      bundleSummary: 'Your Custom Fit Summary',
      bundleDiscount: 'Fit Bundle Discount (10%)',
      totalAfter: 'Bundle Total',
      addBundle: 'Add Full Fit to Bag',
      addedBundle: 'Full Fit Added to Bag!',
    },
    reels: {
      eyebrow: '@DIVORA.EGY LIVE FEED',
      title: 'Latest Reels & Collabs',
      subtitle:
        'Straight from our Elbishbishy Street showroom and nighttime street shoots.',
      watchReel: 'Watch on Instagram',
      followUs: 'Follow @divora.egy',
    },
    showroom: {
      eyebrow: 'VISIT THE SHOWROOM',
      title: 'Step Into DIVORA New Damietta',
      subtitle:
        'Experience heavyweight fabrics in person in front of our signature LED mirror on Elbishbishy Street.',
      addressLabel: 'Location',
      addressValue: 'New Damietta — Elbishbishy Street',
      hoursLabel: 'Opening Hours',
      hoursValue: 'Daily 2:00 PM – 12:00 AM',
      shippingLabel: 'Fast Delivery',
      shippingValue: 'Same-day across Damietta • 2–4 days nationwide Egypt',
      dmBtn: 'Message @divora.egy on IG',
      mapBtn: 'Open in Google Maps',
      feature1: 'LED Try-On Mirror Experience',
      feature2: 'Easy Showroom Exchange',
      feature3: '6+ Authentic Egyptian Brands',
    },
    cart: {
      title: 'Shopping Bag',
      wishlistTitle: 'Saved Items',
      emptyCart: 'Your bag is empty—explore our latest drops!',
      emptyWishlist: 'No saved pieces yet.',
      promoPlaceholder: 'Promo code (DIVORA20 or FRIENDS3)',
      apply: 'Apply',
      shippingZone: 'Delivery Zone',
      zones: {
        pickup: 'Showroom Pickup — Elbishbishy St (Free)',
        newDamietta: 'New Damietta Same-Day (40 EGP)',
        damietta: 'Damietta City / Ras El Bar (60 EGP)',
        egypt: 'All Egypt Governorates (90 EGP)',
      },
      subtotal: 'Subtotal',
      discount: 'Discount',
      shipping: 'Shipping',
      total: 'Total',
      checkoutBtn: 'Proceed to Checkout',
      checkoutTitle: 'Order Delivery Details',
      fullName: 'Full Name',
      phone: 'Mobile / WhatsApp',
      address: 'Detailed Address',
      paymentMethod: 'Payment Method',
      cod: 'Cash on Delivery',
      instapay: 'InstaPay',
      vodafone: 'Vodafone Cash',
      confirmOrder: 'Confirm Order & Generate Slip',
      orderSuccessTitle: 'Order Confirmed! ⚡',
      orderSuccessDesc:
        'Copy your order slip below and send it to @divora.egy DM for instant dispatch.',
      copyOrder: 'Copy Order Summary',
      sendToIg: 'Send to @divora.egy on IG',
      backToShop: 'Continue Shopping',
    },
    footer: {
      tagline: 'New Damietta’s premier destination for curated Egyptian local streetwear.',
      rights: '© 2026 DIVORA EGY — New Damietta, Elbishbishy Street. All rights reserved.',
    },
  },
} as const;
