export type Language = 'en' | 'ar';

export interface Translations {
  brandName: string;
  utilityBanner: string;
  uploadArtwork: string;
  bulkTradeAccounts: string;
  bulkTradeActive: string;
  navAdvertising: string;
  navPrintServices: string;
  navOfficeTools: string;
  instantQuote: string;
  shoppingCartLabel: (count: number) => string;
  heroBadge: string;
  heroTechTag: string;
  heroHeadline: string;
  heroBody: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImageCaption: string;
  heroImageTag: string;
  builderTitle: string;
  builderSubtitle: string;
  builderCurrencyNote: string;
  step1Title: string;
  step2Title: string;
  step3Title: string;
  step4Title: string;
  step5Title: string;
  dropzoneTitle: string;
  dropzoneSubtitle: string;
  browseFiles: string;
  proofEmailLabel: string;
  proofEmailPlaceholder: string;
  proofEmailError: string;
  finishingNotesLabel: string;
  finishingNotesPlaceholder: string;
  summaryTitle: string;
  summaryStatus: string;
  sumDimensions: string;
  sumStock: string;
  sumQuantity: string;
  sumTurnaround: string;
  sumArtwork: string;
  estimatedTotal: string;
  perUnit: string;
  unitSingular: string;
  unitPlural: string;
  quoteSavedBanner: (id: string) => string;
  requestCustomQuote: string;
  addPrintRunToCart: string;
  addedPrintRunToCart: string;
  recentSavedQuotes: string;
  savedCount: (count: number) => string;
  spotlightTitle: string;
  spotlightBody: string;
  selectBtn: string;
  footerTagline: string;
  footerServicesCol: string;
  footerStorefrontCol: string;
  footerAddress: string;
  // Office tools catalog
  toolsEyebrow: string;
  toolsDeliveryTag: string;
  toolsHeadline: string;
  toolsBody: string;
  toolsTradeActiveBtn: string;
  toolsTradeApplyBtn: string;
  toolsConfigurePrintBtn: string;
  toolsSearchPlaceholder: string;
  toolsSortFeatured: string;
  toolsSortLowHigh: string;
  toolsSortHighLow: string;
  toolsNoResults: (q: string) => string;
  toolsResetFilters: string;
  toolsAddToBag: string;
  toolsAdded: string;
  // Cart drawer
  bagTitle: string;
  freeDeliveryUnlocked: string;
  freeDeliveryRemaining: (amount: string) => string;
  bagEmptyTitle: string;
  bagEmptyBody: string;
  fulfillmentTitle: string;
  storePickupFree: string;
  localDeliveryFree: string;
  localDeliveryPaid: string;
  fullNamePlaceholder: string;
  receiptEmailPlaceholder: string;
  streetAddressPlaceholder: string;
  checkoutErrorBasic: string;
  checkoutErrorAddress: string;
  subtotalLabel: string;
  localCourierLabel: string;
  freeLabel: string;
  totalTaxPickupLabel: string;
  confirmPickupOrder: string;
  confirmDeliveryOrder: string;
  orderConfirmedTitle: (id: string) => string;
  orderPickupNote: string;
  orderDeliveryNote: string;
  receiptSentTo: string;
  totalCharged: string;
  continueBrowsing: string;
  removeLabel: string;
  decreaseQty: string;
  increaseQty: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: 'GulfMasters',
    utilityBanner: 'Same-day print pickup before 2:00 PM • Free local delivery on orders over $75',
    uploadArtwork: 'Upload Artwork',
    bulkTradeAccounts: 'Bulk Trade Accounts',
    bulkTradeActive: 'Bulk Trade Active (-15%)',
    navAdvertising: 'Advertising & Signage',
    navPrintServices: 'Print Services & Quote',
    navOfficeTools: 'Office Tools Catalog',
    instantQuote: 'Instant Quote',
    shoppingCartLabel: (c) => `Shopping cart, ${c} ${c === 1 ? 'item' : 'items'}`,
    heroBadge: 'Commercial & Walk-In Print',
    heroTechTag: 'CMYK • UV Large Format',
    heroHeadline: 'Custom printing, signage & ad runs built to deadline',
    heroBody:
      'Configure paper stocks, large-format dimensions, and turnaround speed in seconds. Built for marketing teams launching campaigns and students binding final projects.',
    heroPrimaryCta: 'Configure Print Quote',
    heroSecondaryCta: 'Browse Office Tools',
    heroImageCaption: 'Press-checked color proofs on every commercial run',
    heroImageTag: '24h Express Available',
    builderTitle: 'Interactive print & ad quote builder',
    builderSubtitle: 'Pick a service category below to update dimensions, stocks, and live unit pricing.',
    builderCurrencyNote: 'All prices in USD • Tax calculated at pickup',
    step1Title: '1. Format & Dimensions',
    step2Title: '2. Paper Stock or Material',
    step3Title: '3. Run Quantity',
    step4Title: '4. Turnaround Speed',
    step5Title: '5. Print-Ready Artwork',
    dropzoneTitle: 'Drop PDF, AI, or 300 DPI PNG artwork',
    dropzoneSubtitle: 'Include 3mm bleed • CMYK color profile',
    browseFiles: 'Browse Files',
    proofEmailLabel: 'Proof delivery email',
    proofEmailPlaceholder: 'marketing@company.com',
    proofEmailError: 'Please enter a valid email address for proof delivery.',
    finishingNotesLabel: 'Finishing or grommet notes',
    finishingNotesPlaceholder: 'e.g. Rounded corners, brass grommets',
    summaryTitle: 'Live Quote Summary',
    summaryStatus: 'Press Ready',
    sumDimensions: 'Dimensions',
    sumStock: 'Stock / Material',
    sumQuantity: 'Quantity',
    sumTurnaround: 'Turnaround',
    sumArtwork: 'Artwork',
    estimatedTotal: 'Estimated Total',
    perUnit: 'unit',
    unitSingular: 'unit',
    unitPlural: 'units',
    quoteSavedBanner: (id) =>
      `Quote #${id} saved. Our prepress team will send your proof within 2 hours.`,
    requestCustomQuote: 'Request Custom Quote',
    addPrintRunToCart: 'Add Print Run to Cart',
    addedPrintRunToCart: 'Added Print Run to Bag ✓',
    recentSavedQuotes: 'Recent Saved Quotes',
    savedCount: (c) => `${c} saved`,
    spotlightTitle: 'Advertising & commercial signage packages',
    spotlightBody:
      'Outfitting a storefront, trade booth, or campus event? Load a ready-made advertising package directly into the quote builder.',
    selectBtn: 'Select',
    footerTagline:
      'Commercial printing, advertising signage, and precision office tools for teams, studios, and students.',
    footerServicesCol: 'Services & Catalog',
    footerStorefrontCol: 'Storefront & Pressroom',
    footerAddress: '418 Trade Center Blvd • Mon–Sat 8:00 AM – 7:00 PM',
    toolsEyebrow: 'Pressroom & Studio Equipment',
    toolsDeliveryTag: 'Same-Day Pickup & Local Courier',
    toolsHeadline: 'Precision office tools, trimmers & finishing supplies',
    toolsBody:
      'Commercial-grade paper trimmers, spiral binding punches, D50 color guides, and archival stocks used on our own pressroom floor.',
    toolsTradeActiveBtn: 'Bulk Trade Tier Active (-15%)',
    toolsTradeApplyBtn: 'Apply Bulk Trade (-15%)',
    toolsConfigurePrintBtn: 'Configure Custom Print Run',
    toolsSearchPlaceholder: 'Search SKU or tool name...',
    toolsSortFeatured: 'Sort: Featured',
    toolsSortLowHigh: 'Price: Low to High',
    toolsSortHighLow: 'Price: High to Low',
    toolsNoResults: (q) => `No tools matched "${q}"`,
    toolsResetFilters: 'Reset Filters',
    toolsAddToBag: 'Add to Bag',
    toolsAdded: 'Added ✓',
    bagTitle: 'Your Bag',
    freeDeliveryUnlocked: 'Free local delivery unlocked ($75+ order)',
    freeDeliveryRemaining: (amount) => `Add $${amount} more for free local delivery`,
    bagEmptyTitle: 'Your shopping bag is empty',
    bagEmptyBody:
      'Configure a custom print run or add commercial trimmers and finishing tools from our catalog.',
    fulfillmentTitle: 'Pickup or Local Delivery',
    storePickupFree: 'Store Pickup (Free)',
    localDeliveryFree: 'Local Delivery (Free)',
    localDeliveryPaid: 'Local Delivery (+$12)',
    fullNamePlaceholder: 'Full name or company',
    receiptEmailPlaceholder: 'Receipt & proof email',
    streetAddressPlaceholder: 'Street address & suite',
    checkoutErrorBasic: 'Please enter your name and email address to confirm your order.',
    checkoutErrorAddress: 'Please enter a local delivery street address.',
    subtotalLabel: 'Subtotal',
    localCourierLabel: 'Local Courier',
    freeLabel: 'FREE',
    totalTaxPickupLabel: 'Total (Tax at pickup)',
    confirmPickupOrder: 'Confirm Pickup Order',
    confirmDeliveryOrder: 'Confirm Delivery Order',
    orderConfirmedTitle: (id) => `Order #${id} Confirmed`,
    orderPickupNote: 'Ready for pressroom pickup at 418 Trade Center Blvd.',
    orderDeliveryNote: 'Scheduled for local courier dispatch.',
    receiptSentTo: 'Receipt sent to',
    totalCharged: 'Total Charged',
    continueBrowsing: 'Continue Browsing',
    removeLabel: 'Remove',
    decreaseQty: 'Decrease quantity',
    increaseQty: 'Increase quantity',
  },
  ar: {
    brandName: 'غلف ماسترز',
    utilityBanner: 'استلام الطباعة في نفس اليوم قبل 2:00 مساءً • توصيل محلي مجاني للطلبات فوق 75$',
    uploadArtwork: 'رفع ملف التصميم',
    bulkTradeAccounts: 'حسابات الجملة والشركات',
    bulkTradeActive: 'خصم الجملة مفعّل (-15%)',
    navAdvertising: 'الدعاية واللوحات الإعلانية',
    navPrintServices: 'خدمات الطباعة وعروض الأسعار',
    navOfficeTools: 'كتالوج أدوات المكتب',
    instantQuote: 'عرض سعر فوري',
    shoppingCartLabel: (c) => `سلة التسوق، ${c} عناصر`,
    heroBadge: 'طباعة تجارية وفورية',
    heroTechTag: 'CMYK • طباعة UV كبيرة الحجم',
    heroHeadline: 'طباعة مخصصة، لوحات إعلانية وحملات تُسلّم في موعدها',
    heroBody:
      'حدّد نوع الورق، المقاسات الكبيرة، وسرعة التنفيذ خلال ثوانٍ. مصمم لفرق التسويق لإطلاق الحملات وللطلاب لتجليد مشاريع التخرج.',
    heroPrimaryCta: 'إعداد عرض سعر الطباعة',
    heroSecondaryCta: 'تصفح أدوات المكتب',
    heroImageCaption: 'بروفات ألوان مفحوصة على المطبعة لكل طلب تجاري',
    heroImageTag: 'تنفيذ سريع خلال 24 ساعة',
    builderTitle: 'مُنشئ عروض أسعار الطباعة والإعلانات التفاعلي',
    builderSubtitle: 'اختر فئة الخدمة أدناه لتحديث المقاسات والخامات والأسعار الفورية للوحدة.',
    builderCurrencyNote: 'جميع الأسعار بالدولار الأمريكي • تُحتسب الضريبة عند الاستلام',
    step1Title: '1. المقاس والأبعاد',
    step2Title: '2. نوع الورق أو الخامة',
    step3Title: '3. كمية الطباعة',
    step4Title: '4. سرعة التنفيذ',
    step5Title: '5. ملف التصميم الجاهز للطباعة',
    dropzoneTitle: 'اسحب وأفلت ملف PDF أو AI أو PNG بدقة 300 DPI',
    dropzoneSubtitle: 'أضف هامش قص 3 مم • نظام ألوان CMYK',
    browseFiles: 'تصفح الملفات',
    proofEmailLabel: 'بريد استلام البروفة التجريبية',
    proofEmailPlaceholder: 'marketing@company.com',
    proofEmailError: 'يرجى إدخال بريد إلكتروني صحيح لاستلام البروفة.',
    finishingNotesLabel: 'ملاحظات التشطيب أو الحلقات المعدنية',
    finishingNotesPlaceholder: 'مثال: زوايا دائرية، حلقات نحاسية للتعليق',
    summaryTitle: 'ملخص عرض السعر الفوري',
    summaryStatus: 'جاهز للطباعة',
    sumDimensions: 'المقاس',
    sumStock: 'الورق / الخامة',
    sumQuantity: 'الكمية',
    sumTurnaround: 'مدة التنفيذ',
    sumArtwork: 'ملف التصميم',
    estimatedTotal: 'الإجمالي التقديري',
    perUnit: 'للوحدة',
    unitSingular: 'وحدة',
    unitPlural: 'وحدة',
    quoteSavedBanner: (id) =>
      `تم حفظ عرض السعر #${id}. سيرسل فريق ما قبل الطباعة البروفة خلال ساعتين.`,
    requestCustomQuote: 'طلب عرض سعر مخصص',
    addPrintRunToCart: 'إضافة الطلب إلى السلة',
    addedPrintRunToCart: 'تمت الإضافة إلى السلة ✓',
    recentSavedQuotes: 'عروض الأسعار المحفوظة مؤخراً',
    savedCount: (c) => `${c} محفوظ`,
    spotlightTitle: 'باقات الدعاية واللوحات التجارية',
    spotlightBody:
      'هل تجهّز واجهة متجر أو جناح معرض أو فعالية جامعية؟ حمّل باقة إعلانية جاهزة مباشرة في حاسبة الأسعار.',
    selectBtn: 'اختيار',
    footerTagline:
      'طباعة تجارية، لوحات إعلانية، وأدوات مكتبية دقيقة للفرق والاستوديوهات والطلاب.',
    footerServicesCol: 'الخدمات والكتالوج',
    footerStorefrontCol: 'المعرض والمطبعة',
    footerAddress: '418 شارع مركز التجارة • الإثنين–السبت 8:00 ص – 7:00 م',
    toolsEyebrow: 'معدات المطبعة والاستوديو',
    toolsDeliveryTag: 'استلام في نفس اليوم وتوصيل محلي',
    toolsHeadline: 'أدوات مكتبية دقيقة، قطّاعات ورق ومستلزمات التجليد',
    toolsBody:
      'قطّاعات ورق احترافية، ماكينات تخريم وتجليد سلكي، أدلة ألوان D50، وأوراق أرشيفية نستخدمها في مطبعتنا.',
    toolsTradeActiveBtn: 'خصم الجملة مفعّل (-15%)',
    toolsTradeApplyBtn: 'تفعيل خصم الجملة (-15%)',
    toolsConfigurePrintBtn: 'إعداد طلب طباعة مخصص',
    toolsSearchPlaceholder: 'ابحث برمز المنتج أو اسم الأداة...',
    toolsSortFeatured: 'الترتيب: المميزة',
    toolsSortLowHigh: 'السعر: من الأقل للأعلى',
    toolsSortHighLow: 'السعر: من الأعلى للأقل',
    toolsNoResults: (q) => `لا توجد أدوات مطابقة للبحث "${q}"`,
    toolsResetFilters: 'إعادة ضبط الفلاتر',
    toolsAddToBag: 'أضف إلى السلة',
    toolsAdded: 'تمت الإضافة ✓',
    bagTitle: 'سلة التسوق',
    freeDeliveryUnlocked: 'تم تفعيل التوصيل المحلي المجاني (للطلبات فوق 75$)',
    freeDeliveryRemaining: (amount) => `أضف ${amount}$ للحصول على توصيل محلي مجاني`,
    bagEmptyTitle: 'سلة التسوق فارغة',
    bagEmptyBody:
      'قم بإعداد طلب طباعة مخصص أو أضف قطّاعات الورق وأدوات التجليد من الكتالوج.',
    fulfillmentTitle: 'الاستلام أو التوصيل المحلي',
    storePickupFree: 'استلام من المتجر (مجاني)',
    localDeliveryFree: 'توصيل محلي (مجاني)',
    localDeliveryPaid: 'توصيل محلي (+12$)',
    fullNamePlaceholder: 'الاسم الكامل أو اسم الشركة',
    receiptEmailPlaceholder: 'البريد الإلكتروني للفاتورة والبروفة',
    streetAddressPlaceholder: 'عنوان الشارع ورقم المكتب',
    checkoutErrorBasic: 'يرجى إدخال الاسم والبريد الإلكتروني لتأكيد الطلب.',
    checkoutErrorAddress: 'يرجى إدخال عنوان التوصيل المحلي.',
    subtotalLabel: 'المجموع الفرعي',
    localCourierLabel: 'رسوم التوصيل المحلي',
    freeLabel: 'مجاني',
    totalTaxPickupLabel: 'الإجمالي (الضريبة عند الاستلام)',
    confirmPickupOrder: 'تأكيد طلب الاستلام',
    confirmDeliveryOrder: 'تأكيد طلب التوصيل',
    orderConfirmedTitle: (id) => `تم تأكيد الطلب #${id}`,
    orderPickupNote: 'جاهز للاستلام من المطبعة في 418 شارع مركز التجارة.',
    orderDeliveryNote: 'تمت جدولته للإرسال عبر المندوب المحلي.',
    receiptSentTo: 'تم إرسال الفاتورة إلى',
    totalCharged: 'إجمالي المبلغ',
    continueBrowsing: 'مواصلة التصفح',
    removeLabel: 'حذف',
    decreaseQty: 'إنقاص الكمية',
    increaseQty: 'زيادة الكمية',
  },
};

// Domain value translations for Arabic mode
export const AR_SERVICE_COPY: Record<
  string,
  { name: string; subtitle: string; startingPrice: string }
> = {
  cards: {
    name: 'بطاقات العمل والقرطاسية',
    subtitle: '350 جم مطفي، قطن وختم حراري',
    startingPrice: 'تبدأ من $29',
  },
  signage: {
    name: 'الدعاية واللوحات الكبيرة',
    subtitle: 'بنرات فينيل، رول أب وملصقات',
    startingPrice: 'تبدأ من $68',
  },
  brochures: {
    name: 'البروشورات والمنشورات',
    subtitle: 'ثلاثية الطي، كتيبات وقوائم طعام',
    startingPrice: 'تبدأ من $84',
  },
  binding: {
    name: 'تجليد الطلاب والرسائل العلمية',
    subtitle: 'سلكي، غلاف مقوى وبوسترات A1',
    startingPrice: 'تبدأ من $14',
  },
};

export const AR_SPEC_LABELS: Record<string, string> = {
  // Sizes
  '3.5 × 2 in (Standard)': '3.5 × 2 إنش (قياسي)',
  '3.5 × 3.5 in (Square)': '3.5 × 3.5 إنش (مربع)',
  '24 × 36 in (Poster)': '24 × 36 إنش (بوستر)',
  '36 × 72 in (Banner)': '36 × 72 إنش (بنر)',
  '24 × 36 in (Foam Board)': '24 × 36 إنش (فوم بورد)',
  '33 × 80 in (Roll-Up Stand)': '33 × 80 إنش (ستاند رول أب)',
  '48 × 96 in (Storefront Vinyl)': '48 × 96 إنش (فينيل واجهات)',
  '8.5 × 11 in (Tri-Fold)': '8.5 × 11 إنش (مطوي ثلاثي)',
  '5.5 × 8.5 in (Half-Page)': '5.5 × 8.5 إنش (نصف صفحة)',
  '11 × 17 in (Bi-Fold Menu)': '11 × 17 إنش (قائمة مطوية)',
  '8.5 × 11 in (12pg Booklet)': '8.5 × 11 إنش (كتيب 12 صفحة)',
  '8.5 × 11 in (Letter Bound)': '8.5 × 11 إنش (مجلد Letter)',
  'A4 (210 × 297 mm)': 'A4 (210 × 297 مم)',
  'A1 (23.4 × 33.1 in Poster)': 'A1 (23.4 × 33.1 إنش بوستر)',
  'A0 (33.1 × 46.8 in Pin-Up)': 'A0 (33.1 × 46.8 إنش لوحة عرض)',
  // Stocks
  '350gsm Matte Silk': '350 جم حريري مطفي',
  '400gsm Soft-Touch': '400 جم ملمس مخملي ناعم',
  '13oz Outdoor Vinyl': 'فينيل خارجي 13 أونصة',
  '5mm Foam-Core': 'فوم كور 5 مم',
  'Perforated Window Film': 'فينيل نوافذ مثقب',
  'Retractable Aluminum Hardware': 'ستاند ألمنيوم قابل للسحب',
  '170gsm Gloss Silk': '170 جم حريري لامع',
  '200gsm Uncoated Offset': '200 جم ورق أوفست غير مطلي',
  '250gsm Satin Cover': '250 جم غلاف ساتان',
  'Waterproof Synthetic Menu': 'ورق صناعي مقاوم للماء للقوائم',
  '100gsm Archival Bond + Coil': '100 جم ورق أرشيفي + سلك حلزوني',
  '120gsm Satin + Buckram Hardcover': '120 جم ساتان + غلاف مقوى قماشي',
  '180gsm Matte Presentation Plot': '180 جم مطفي للرسومات الهندسية',
  'Clear Acetate + Embossed Spine': 'غلاف شفاف + كعب بارز',
  // Speeds
  'Standard (3–4 days)': 'عادي (3–4 أيام)',
  'Standard (3–4d)': 'عادي (3–4 أيام)',
  'Express 24h Rush': 'سريع خلال 24 ساعة',
  '24h Rush (+25%)': 'سريع 24 ساعة (+25%)',
};

export const AR_AD_PACKAGES: Record<string, { title: string; specs: string }> = {
  'pkg-rollup': { title: 'ستاند رول أب', specs: '33 × 80 إنش • ألمنيوم' },
  'pkg-window-vinyl': { title: 'فينيل نوافذ', specs: 'مثقب • حبر UV' },
  'pkg-foam-boards': { title: 'ألواح فوم بورد', specs: '24 × 36 إنش • 5 مم' },
};

export const AR_TOOL_CATEGORIES: Record<string, string> = {
  'All Tools': 'جميع الأدوات',
  'Cutting & Trimming': 'القص والتشذيب',
  'Binding & Finishing': 'التجليد والتشطيب',
  'Color & Prepress': 'الألوان وما قبل الطباعة',
  'Bulk Paper & Packs': 'حزم الورق بالجملة',
};

export const AR_TOOLS_COPY: Record<
  string,
  {
    name: string;
    specLine: string;
    description: string;
    leadTime: string;
    highlights: string[];
  }
> = {
  'tool-rotary-18': {
    name: 'قطّاعة ورق دوارة احترافية (18 إنش)',
    specLine: 'طول قص 18 إنش • سعة 30 ورقة',
    description:
      'شفرة فولاذية دوارة ذاتية الشحذ على مسار ألمنيوم دقيق مع مشبك ورق تلقائي وشبكة قياس بالإنش والمليمتر.',
    leadTime: 'استلام في نفس اليوم',
    highlights: [
      'تقص حتى 30 ورقة بوزن 80 جم أو كرتون 400 جم',
      'مسطرة ألمنيوم مزدوجة التدريج ومصد خلفي قابل للتعديل',
      'تشمل عجلة قص بديلة من فولاذ التنغستن',
    ],
  },
  'tool-spiral-binder': {
    name: 'ماكينة تخريم وتجليد حلزوني وسلكي تجارية',
    specLine: 'تباعد 4:1 • تخريم يدوي 20 ورقة',
    description:
      'ماكينة تخريم معدنية بالكامل مع أداة إدخال السلك الكهربائي لملفات العمارة وعروض الوكالات ورسائل التخرج.',
    leadTime: 'استلام في نفس اليوم',
    highlights: [
      'دبابيس قابلة للفصل لمقاسات الكتب المخصصة وA4 وLetter',
      'عمق هامش قابل للتعديل (2.5 إلى 6.5 مم) للأغلفة السميكة',
      'تشمل علبة بداية من 50 سلكاً حلزونياً أسود مقاس 12 مم',
    ],
  },
  'tool-swatch-kit': {
    name: 'طقم عينات ألوان CMYK وكتالوج الورق المطلي',
    specLine: 'أكثر من 2,800 درجة لون معايرة • مجموعة عينات ورق',
    description:
      'دليل ألوان CMYK معتمد من المطبعة مع مجموعة عينات ورق فعلية بوزن 350 جم و400 جم مخملي وورق قطني.',
    leadTime: 'يشحن اليوم',
    highlights: [
      'قيم ألوان معايرة بإضاءة D50 لمطابع غلف ماسترز',
      'يتضمن 14 عينة فعلية للكرتون والفينيل والورق الأرشيفي',
      'يأتي مع حافظة أرشيفية واقية',
    ],
  },
  'tool-cutting-mat-kit': {
    name: 'لوح قص هندسي ومسطرة T وأداة تقويس الزوايا',
    specLine: 'لوح A2 مقاس 18 × 24 إنش • قطاعة زوايا 3 مم',
    description:
      'لوح قص ذاتي الالتئام بخمس طبقات باللون الأخضر الداكن مع مسطرة T من الفولاذ ومشرط نحاسي ومقوّس زوايا.',
    leadTime: 'استلام في نفس اليوم',
    highlights: [
      'سطح غير عاكس ذاتي الالتئام بتدريج متري وإنش',
      'مقوّس زوايا مزدوج (3 مم / 10 مم) يقص البطاقات المغلفة',
      'يتضمن 10 شفرات كربونية احتياطية مقاس #11',
    ],
  },
  'tool-archival-ream': {
    name: 'ورق عروض ساتان 120 جم (500 ورقة)',
    specLine: '8.5 × 11 إنش • خالٍ من الأحماض FSC',
    description:
      'ورق عروض أبيض ناصع عالي العتامة بوزن 120 جم مصمم للطباعة الليزرية الملونة على الوجهين دون شفافية.',
    leadTime: 'استلام في نفس اليوم',
    highlights: [
      'سطوع 98 ISO مع سطح أملس فائق النعومة',
      'مقاوم للالتفاف في الطابعات الليزرية عالية السرعة',
      'مغلف بغلاف كرافت عازل للرطوبة',
    ],
  },
  'tool-thermal-laminator': {
    name: 'جهاز تغليف حراري تجاري A3 بـ 4 أسطوانات',
    specLine: 'عرض 13 إنش • أغلفة 3–10 ميل',
    description:
      'جهاز تغليف سريع التسخين بأربع أسطوانات لقوائم المطاعم واللوحات المقاومة للماء ولوحات العرض.',
    leadTime: 'استلام في اليوم التالي',
    highlights: [
      'تحكم رقمي بالحرارة مع مفتاح عكسي لفك الانحشار',
      'يدعم التغليف الحراري والبارد الحساس للضغط',
      'يشمل 25 غلافاً مطفياً لقوائم الطعام بسماكة 5 ميل',
    ],
  },
};

export function localizeSpec(value: string, lang: Language): string {
  if (lang === 'en') return value;
  return AR_SPEC_LABELS[value] ?? value;
}
