import { AdvertisingPackage, CartItem, OfficeTool, ServiceCategory, SpeedOption } from '../types';

export const HERO_BANNER_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAF0ViukJh_Tz9mjxqwGD8ZENdQvV2w3_TOlj-yfk_NEOxaZJ7wERput0fu_4YMkwrDfy2iIYG8VUTlnuwv-wW-wq0cXzikWH0ocYnGYe1r21pjGoHpnskFr_OiNni1RhPqdNbtmMSenzSZcSQ6IwbU6K5Icf5HrAmsHBmM8MqlJQhslYElXMOscUGedOyB9Jk9AyFT7FjyXEEc2k-FMboWxsgSv-WOMmajkE7QnjVmyyrDIS9mg4Z8hAgBluM';

export const SIGNAGE_SHOWCASE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDBP0suexBtGyY8uNHjQ7BDgTJmPDPysJSBGylewUbLAwrPg9TL1L-u-8RVlV7OBhTuq3oOHjMFMuhxWW_KkA4f7XjVc9FY7l48qYSLwDaK7PBzfNlVUmGth_1WGg4chPbrs3UfQgnf1W24o38qtCI7RqhDzoeqyJDW7G3oY9H4OL2ygfgGbQLpeteckqr2nxjzdoNkGgT0QXuBiKLA8D9jBekceJozNr2PCe3XXh_Wry2PDob8FfPxftYDHtA';

export const SPEED_OPTIONS: SpeedOption[] = [
  {
    label: 'Standard (3–4 days)',
    shortLabel: 'Standard (3–4d)',
    rushMult: 1,
  },
  {
    label: 'Express 24h Rush',
    shortLabel: '24h Rush (+25%)',
    rushMult: 1.25,
    isRush: true,
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'cards',
    name: 'Business Cards & Stationery',
    subtitle: '350gsm matte, cotton & foil',
    startingPrice: 'From $29',
    icon: 'style',
    sizes: [
      { label: '3.5 × 2 in (Standard)', mult: 1 },
      { label: '3.5 × 3.5 in (Square)', mult: 1.15 },
      { label: '24 × 36 in (Poster)', mult: 1.8 },
      { label: '36 × 72 in (Banner)', mult: 2.4 },
    ],
    stocks: [
      { label: '350gsm Matte Silk', add: 0 },
      { label: '400gsm Soft-Touch', add: 14 },
      { label: '13oz Outdoor Vinyl', add: 22 },
      { label: '5mm Foam-Core', add: 28 },
    ],
    quantities: [
      { qty: 100, basePrice: 36 },
      { qty: 250, basePrice: 58 },
      { qty: 500, basePrice: 89 },
      { qty: 1000, basePrice: 138 },
    ],
  },
  {
    id: 'signage',
    name: 'Advertising & Large Signage',
    subtitle: 'Vinyl banners, roll-ups & decals',
    startingPrice: 'From $68',
    icon: 'campaign',
    sizes: [
      { label: '24 × 36 in (Foam Board)', mult: 1 },
      { label: '33 × 80 in (Roll-Up Stand)', mult: 1.55 },
      { label: '36 × 72 in (Banner)', mult: 1.4 },
      { label: '48 × 96 in (Storefront Vinyl)', mult: 2.1 },
    ],
    stocks: [
      { label: '13oz Outdoor Vinyl', add: 0 },
      { label: '5mm Foam-Core', add: 12 },
      { label: 'Perforated Window Film', add: 18 },
      { label: 'Retractable Aluminum Hardware', add: 36 },
    ],
    quantities: [
      { qty: 1, basePrice: 42 },
      { qty: 2, basePrice: 78 },
      { qty: 5, basePrice: 175 },
      { qty: 10, basePrice: 320 },
    ],
  },
  {
    id: 'brochures',
    name: 'Brochures & Flyers',
    subtitle: 'Tri-fold, saddle-stitch & menus',
    startingPrice: 'From $84',
    icon: 'menu_book',
    sizes: [
      { label: '8.5 × 11 in (Tri-Fold)', mult: 1 },
      { label: '5.5 × 8.5 in (Half-Page)', mult: 0.85 },
      { label: '11 × 17 in (Bi-Fold Menu)', mult: 1.35 },
      { label: '8.5 × 11 in (12pg Booklet)', mult: 1.9 },
    ],
    stocks: [
      { label: '170gsm Gloss Silk', add: 0 },
      { label: '200gsm Uncoated Offset', add: 16 },
      { label: '250gsm Satin Cover', add: 24 },
      { label: 'Waterproof Synthetic Menu', add: 38 },
    ],
    quantities: [
      { qty: 100, basePrice: 84 },
      { qty: 250, basePrice: 128 },
      { qty: 500, basePrice: 196 },
      { qty: 1000, basePrice: 295 },
    ],
  },
  {
    id: 'binding',
    name: 'Student & Thesis Binding',
    subtitle: 'Spiral, hardcover & A1 posters',
    startingPrice: 'From $14',
    icon: 'school',
    sizes: [
      { label: '8.5 × 11 in (Letter Bound)', mult: 1 },
      { label: 'A4 (210 × 297 mm)', mult: 1 },
      { label: 'A1 (23.4 × 33.1 in Poster)', mult: 1.45 },
      { label: 'A0 (33.1 × 46.8 in Pin-Up)', mult: 1.95 },
    ],
    stocks: [
      { label: '100gsm Archival Bond + Coil', add: 0 },
      { label: '120gsm Satin + Buckram Hardcover', add: 24 },
      { label: '180gsm Matte Presentation Plot', add: 12 },
      { label: 'Clear Acetate + Embossed Spine', add: 10 },
    ],
    quantities: [
      { qty: 1, basePrice: 14 },
      { qty: 3, basePrice: 38 },
      { qty: 5, basePrice: 59 },
      { qty: 10, basePrice: 108 },
    ],
  },
];

export const ADVERTISING_PACKAGES: AdvertisingPackage[] = [
  {
    id: 'pkg-rollup',
    title: 'Roll-Up Stand',
    specs: '33 × 80 in • Aluminum',
    price: 115,
    serviceId: 'signage',
    sizeLabel: '33 × 80 in (Roll-Up Stand)',
    stockLabel: 'Retractable Aluminum Hardware',
    qty: 1,
  },
  {
    id: 'pkg-window-vinyl',
    title: 'Window Vinyl',
    specs: 'Perforated • UV Ink',
    price: 68,
    serviceId: 'signage',
    sizeLabel: '48 × 96 in (Storefront Vinyl)',
    stockLabel: 'Perforated Window Film',
    qty: 1,
  },
  {
    id: 'pkg-foam-boards',
    title: 'Foam Boards',
    specs: '24 × 36 in • 5mm',
    price: 42,
    serviceId: 'signage',
    sizeLabel: '24 × 36 in (Foam Board)',
    stockLabel: '5mm Foam-Core',
    qty: 1,
  },
];

export const OFFICE_TOOLS: OfficeTool[] = [
  {
    id: 'tool-rotary-18',
    sku: 'GM-CUT-440',
    name: 'Heavy-Duty Rotary Paper Trimmer (18")',
    category: 'Cutting & Trimming',
    specLine: '18 in cut length • 30-sheet capacity',
    description:
      'Self-sharpening ground steel rotary blade on a machined aluminum rail with automatic paper clamp and imperial/metric studio grid.',
    price: 124.0,
    inStock: true,
    leadTime: 'Same-day pickup',
    image: '/src/assets/images/tool_rotary_trimmer_1797306125664.jpg',
    fallbackIcon: 'content_cut',
    highlights: [
      'Cuts up to 30 sheets of 80gsm bond or 400gsm card stock',
      'Dual-scale anodized aluminum ruler and adjustable backstop',
      'Replaceable tungsten-steel rotary wheel included',
    ],
  },
  {
    id: 'tool-spiral-binder',
    sku: 'GM-BND-210',
    name: 'Commercial Coil & Wire Binding Punch',
    category: 'Binding & Finishing',
    specLine: '4:1 pitch • 20-sheet manual punch',
    description:
      'All-metal desktop punching and electric coil inserter built for architectural portfolios, agency pitch decks, and thesis runs.',
    price: 218.0,
    inStock: true,
    leadTime: 'Same-day pickup',
    image: '/src/assets/images/tool_spiral_binder_1797306125762.jpg',
    fallbackIcon: 'menu_book',
    highlights: [
      'Disengageable pins accommodate custom book and A4/Letter sizes',
      'Adjustable depth margin (2.5mm to 6.5mm) for thick covers',
      'Includes starter box of 50 black 12mm spiral coils',
    ],
  },
  {
    id: 'tool-swatch-kit',
    sku: 'GM-CLR-880',
    name: 'CMYK Process & Coated/Uncoated Swatch Kit',
    category: 'Color & Prepress',
    specLine: '2,800+ calibrated swatches • Paper deck',
    description:
      'Pressroom-verified CMYK bridge guide paired with our physical 350gsm, 400gsm soft-touch, and textured cotton paper sample deck.',
    price: 64.0,
    inStock: true,
    leadTime: 'Ships today',
    image: '/src/assets/images/tool_color_swatches_1797306125754.jpg',
    fallbackIcon: 'palette',
    highlights: [
      'D50 daylight calibrated process values for GulfMasters presses',
      'Includes 14 physical card, vinyl, and archival bond swatches',
      'Protective archival slipcase included',
    ],
  },
  {
    id: 'tool-cutting-mat-kit',
    sku: 'GM-MAT-324',
    name: 'Architect Cutting Mat, T-Square & Corner Kit',
    category: 'Cutting & Trimming',
    specLine: '18 × 24 in A2 mat • 3mm corner punch',
    description:
      'Five-ply self-healing forest green cutting mat bundled with a 24-inch stainless T-square, knurled brass knife, and heavy corner rounder.',
    price: 52.0,
    inStock: true,
    leadTime: 'Same-day pickup',
    image: '/src/assets/images/tool_cutting_mat_kit_1797306126085.jpg',
    fallbackIcon: 'straighten',
    highlights: [
      'Non-glare self-healing surface with 1/8" and metric crosshairs',
      '3mm / 10mm dual-radius card corner punch cuts 10mil laminated stock',
      'Includes 10 spare #11 precision carbon blades',
    ],
  },
  {
    id: 'tool-archival-ream',
    sku: 'GM-PPR-120',
    name: '120gsm Satin Presentation Paper (500 Sheets)',
    category: 'Bulk Paper & Packs',
    specLine: '8.5 × 11 in • FSC Archival Acid-Free',
    description:
      'High-opacity bright white 120gsm presentation paper engineered for double-sided color laser proposals without show-through.',
    price: 38.0,
    inStock: true,
    leadTime: 'Same-day pickup',
    fallbackIcon: 'description',
    highlights: [
      '98 ISO brightness with ultra-smooth calendered finish',
      'Zero curl on high-speed duplex laser presses',
      'Wrapped in moisture-barrier kraft ream',
    ],
  },
  {
    id: 'tool-thermal-laminator',
    sku: 'GM-FIN-330',
    name: 'A3 Commercial 4-Roller Pouch Laminator',
    category: 'Binding & Finishing',
    specLine: '13 in throat • 3–10 mil pouches',
    description:
      'Fast warm-up four-roller heated laminator for restaurant menus, waterproof job-site signage, and studio presentation boards.',
    price: 165.0,
    inStock: true,
    leadTime: 'Next-day pickup',
    fallbackIcon: 'layers',
    highlights: [
      'Digital temperature control with reverse jam-release switch',
      'Handles hot and cold pressure-sensitive mounting films',
      'Includes 25 × 5mil matte menu pouches',
    ],
  },
];

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: 'seed-cards-250',
    kind: 'print',
    title: 'Business Cards & Stationery',
    subtitle: '3.5 × 2 in (Standard) • 350gsm Matte Silk',
    unitPrice: 58.0,
    quantity: 1,
    specs: ['250 units', 'Standard (3–4 days)', 'GulfMasters_Campaign_v3.pdf'],
  },
  {
    id: 'seed-trimmer-18',
    kind: 'tool',
    title: 'Heavy-Duty Rotary Paper Trimmer (18")',
    subtitle: 'SKU GM-CUT-440 • Same-day pickup',
    unitPrice: 124.0,
    quantity: 1,
    image: '/src/assets/images/tool_rotary_trimmer_1797306125664.jpg',
  },
];
