import customsPortDeliveryImg from '../assets/images/customs_port_delivery_1796598311226.jpg';
import europeanLeatherImg from '../assets/images/european_leather_footwear_1796519742990.jpg';
import wholesaleApparelImg from '../assets/images/wholesale_apparel_lots_1796519743444.jpg';
import {
  CatalogItem,
  Language,
  LocalizedText,
  OemGrade,
  OemSystemCategory,
  OriginHub,
  ServiceCategory,
  ShippingMode,
} from '../types';

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const LOGO_SRC = withBase(
  'assets/aistudio/LOGO_WHITE_IKRAMOVA_page-0001-removebg-preview_84eb5756.png'
);

export const SITE_ASSETS = {
  heroPort: withBase('assets/aistudio/pexels-optically-challenged-13433786_07702f60.jpg'),
  heroPortPrevious: withBase('assets/aistudio/anastasios-antoniadis-AMXFr97d00c-unsplash_2c436a12.jpg'),
  apparelCard: withBase('assets/aistudio/junko-nakase-Q-72wa9-7Dg-unsplash_6f0fda0b.jpg'),
  apparelCardPrevious: withBase('assets/aistudio/irene-kredenets-dwKiHoqqxk8-unsplash_8fed0e26.jpg'),
  apparelShowroom: withBase('assets/aistudio/pexels-bertoli-38283677_5a1b7179.jpg'),
  apparelShowroomPrevious: wholesaleApparelImg,
  spareParts: withBase('assets/aistudio/adem-percem-X0O5qtzQ91o-unsplash_bfb20999.jpg'),
  freightInspection: withBase('assets/aistudio/pexels-marcin-jozwiak-199600-2804929_ca12e5c3.jpg'),
  freightSummaryBg: withBase('assets/aistudio/anastasios-antoniadis-AMXFr97d00c-unsplash_2c436a12.jpg'),
  footwearShowcase: withBase('assets/aistudio/pexels-isaac-mitchell-278678383-15065463_a6527653.jpg'),
  footwearShowcasePrevious: europeanLeatherImg,
  sportFootwearShowcase: withBase('assets/aistudio/joshua-diaz-VpJNS_H_KHM-unsplash_941f0f60.jpg'),
  footerWorldMap: withBase('assets/aistudio/pexels-pixabay-41949_fb4823db.jpg'),
  footerWorldMapPrevious: withBase('assets/footer_world_map.jpg'),
  processSourcing: withBase('assets/aistudio/images_da21202a.jpg'),
  processSourcingPrevious: withBase('assets/aistudio/pexels-mandiri-abadi-396768996-15016523_b6d6bc89.jpg'),
  processInspection: withBase('assets/aistudio/pexels-tima-miroshnichenko-6169024_ad1abc4d.jpg'),
  processFreight: withBase('assets/aistudio/pexels-simon-r-minshall-1673444001-28438249_6ca152d6.jpg'),
  processCustoms: withBase('assets/aistudio/william-william-NndKt2kF1L4-unsplash_0dd295d2.jpg'),
  processCustomsPrevious: customsPortDeliveryImg,
  whatsappIcon: withBase('assets/aistudio/image_e309be57.png'),
} as const;

export const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'ar', label: 'عربي' },
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

export const ORIGIN_HUBS: OriginHub[] = [
  'china',
  'turkey',
  'europe',
  'vietnam',
  'bangladesh',
];

export const SHIPPING_MODES: ShippingMode[] = [
  'sea_lcl',
  'container_20',
  'container_40hc',
  'air',
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'freight',
  'parts',
  'apparel',
  'inspection',
];

export const TRANSIT_TIMES: Record<
  OriginHub,
  { seaTransit: [number, number]; airTransit: [number, number] }
> = {
  china: { seaTransit: [28, 36], airTransit: [5, 8] },
  turkey: { seaTransit: [8, 12], airTransit: [2, 4] },
  europe: { seaTransit: [7, 11], airTransit: [2, 4] },
  vietnam: { seaTransit: [32, 40], airTransit: [6, 9] },
  bangladesh: { seaTransit: [30, 38], airTransit: [5, 8] },
};

export const ORIGIN_LABELS: Record<OriginHub, LocalizedText> = {
  china: {
    ar: 'الصين (غوانغجو / نينغبو)',
    en: 'China (Guangzhou / Ningbo)',
    fr: 'Chine (Guangzhou / Ningbo)',
  },
  turkey: {
    ar: 'تركيا (إسطنبول / مرسين)',
    en: 'Turkey (Istanbul / Mersin)',
    fr: 'Turquie (Istanbul / Mersin)',
  },
  europe: {
    ar: 'أوروبا (مرسيليا / برشلونة / جنوة)',
    en: 'Europe (Marseille / Barcelona / Genoa)',
    fr: 'Europe (Marseille / Barcelone / Gênes)',
  },
  vietnam: {
    ar: 'فيتنام (هو تشي منه)',
    en: 'Vietnam (Ho Chi Minh)',
    fr: 'Vietnam (Hô-Chi-Minh)',
  },
  bangladesh: {
    ar: 'بنغلادش (شيتاغونغ)',
    en: 'Bangladesh (Chittagong)',
    fr: 'Bangladesh (Chittagong)',
  },
};

export const SHIPPING_MODE_LABELS: Record<ShippingMode, LocalizedText> = {
  sea_lcl: {
    ar: 'شحن بحري جزئي (LCL - بالمتر المكعب)',
    en: 'Sea Freight LCL (Per CBM)',
    fr: 'Fret Maritime LCL (Par m³)',
  },
  container_20: {
    ar: 'حاوية كاملة 20 قدم (20ft FCL)',
    en: 'Full Container 20ft (FCL)',
    fr: 'Conteneur Complet 20 pieds (FCL)',
  },
  container_40hc: {
    ar: 'حاوية كاملة 40 قدم مرتفعة (40ft HC)',
    en: 'Full Container 40ft High Cube',
    fr: 'Conteneur Complet 40 pieds HC',
  },
  air: {
    ar: 'شحن جوي سريع (Air Cargo)',
    en: 'Air Cargo Express',
    fr: 'Fret Aérien Express',
  },
};

export const SERVICE_CATEGORY_LABELS: Record<ServiceCategory, LocalizedText> = {
  apparel: {
    ar: 'استيراد الملابس والأحذية (جملة)',
    en: 'Apparel & Footwear Wholesale',
    fr: 'Import Textile & Chaussures (Gros)',
  },
  parts: {
    ar: 'قطع الغيار والمطابقة بـ OEM',
    en: 'Spare Parts & OEM Matching',
    fr: 'Pièces de Rechange & Référence OEM',
  },
  freight: {
    ar: 'الشحن الدولي والحاويات',
    en: 'Sea / Air Freight & Containers',
    fr: 'Fret International & Conteneurs',
  },
  inspection: {
    ar: 'المعاينة الفنية والتفتيش قبل الشحن',
    en: 'Pre-Shipment Factory Inspection',
    fr: 'Inspection & Contrôle Avant Embarquement',
  },
};

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'eu-leather-footwear',
    category: 'footwear',
    origin: 'europe',
    moq: {
      ar: '120 زوج / تشكيلة',
      en: '120 Pairs / Lot',
      fr: '120 Paires / Lot',
    },
    sizeRange: {
      ar: 'EU 39 – 45',
      en: 'EU 39 – 45',
      fr: 'EU 39 – 45',
    },
    packaging: {
      ar: 'كراتين تصدير (12 زوج)',
      en: 'Master Cartons (12 Pairs)',
      fr: 'Cartons Export (12 Paires)',
    },
    incoterms: 'EXW / FOB / CIF',
    image: SITE_ASSETS.footwearShowcase,
    name: {
      ar: 'أحذية جلدية وكلاسيكية أوروبية',
      en: 'European Leather & Formal Footwear',
      fr: 'Chaussures en Cuir & Classiques Européennes',
    },
    description: {
      ar: 'تشكيلة جملة من الأحذية الكلاسيكية والسنيكرز الجلدية المصنعة وفق المعايير الأوروبية مع فحص الجودة قبل الشحن.',
      en: 'Wholesale assortments of full-grain leather dress shoes and minimalist sneakers inspected prior to container loading.',
      fr: 'Lots gros de chaussures habillées en cuir et sneakers minimalistes européens avec contrôle qualité avant embarquement.',
    },
    originLabel: {
      ar: 'أوروبا / البرتغال وإيطاليا',
      en: 'Europe (Italy & Portugal)',
      fr: 'Europe (Italie & Portugal)',
    },
  },
  {
    id: 'eu-seasonal-apparel',
    category: 'apparel',
    origin: 'turkey',
    moq: {
      ar: '200 قطعة / موديل',
      en: '200 Units / Style',
      fr: '200 Unités / Modèle',
    },
    sizeRange: {
      ar: 'S – XXL (مقاسات مشكلة)',
      en: 'S – XXL (Assorted)',
      fr: 'S – XXL (Assorties)',
    },
    packaging: {
      ar: 'أكياس فردية + كراتين تصدير',
      en: 'Polybagged + Export Cartons',
      fr: 'Sachets Indiv. + Cartons Export',
    },
    incoterms: 'FOB / CIF Algiers',
    image: SITE_ASSETS.apparelShowroom,
    name: {
      ar: 'ملابس وأقمشة جاهزة بالجملة',
      en: 'Tailored Apparel & Seasonal Knitwear Lots',
      fr: 'Prêt-à-Porter & Lots Textiles Saisonniers',
    },
    description: {
      ar: 'ألبسة رجالية ونسائية وأطفال بتصاميم حديثة وأقمشة قطنية وصوفية عالية الجودة مخصصة لتجار الجملة.',
      en: 'Men’s, women’s, and youth cotton-blend and wool garments sourced directly from audited textile mills.',
      fr: 'Vêtements homme, femme et enfant en coton et laine issus directement d’usines textiles auditées.',
    },
    originLabel: {
      ar: 'تركيا وأوروبا',
      en: 'Turkey & Europe',
      fr: 'Turquie & Europe',
    },
  },
  {
    id: 'active-sport-footwear',
    category: 'footwear',
    origin: 'china',
    moq: {
      ar: '240 زوج / لون',
      en: '240 Pairs / Colorway',
      fr: '240 Paires / Coloris',
    },
    sizeRange: {
      ar: 'EU 36 – 44',
      en: 'EU 36 – 44',
      fr: 'EU 36 – 44',
    },
    packaging: {
      ar: 'كراتين تصدير (20 زوج)',
      en: 'Export Cartons (20 Pairs)',
      fr: 'Cartons Export (20 Paires)',
    },
    incoterms: 'FOB Ningbo / CIF',
    image: SITE_ASSETS.sportFootwearShowcase,
    name: {
      ar: 'أحذية رياضية وكاجوال بكميات تجارية',
      en: 'Commercial Athletic & Casual Sneakers',
      fr: 'Baskets Sport & Casual en Gros Volume',
    },
    description: {
      ar: 'توريد مباشر من مصانع معتمدة بأحدث الموديلات الرياضية مع مطابقة المقاسات والتغليف المخصص للتصدير.',
      en: 'Direct factory-floor procurement of athletic and lifestyle footwear with full size-run verification.',
      fr: 'Approvisionnement direct usine de chaussures sport et lifestyle avec vérification complète des pointures.',
    },
    originLabel: {
      ar: 'الصين وفيتنام',
      en: 'China & Vietnam',
      fr: 'Chine & Vietnam',
    },
  },
];

export const TRANSLATIONS = {
  brand: 'IKRAMOVA INVEST',
  pageTitle: {
    ar: 'إكراموفا أنفست | IKRAMOVA INVEST — الاستيراد، قطع الغيار والشحن الدولي',
    en: 'IKRAMOVA INVEST | Global Import, Sourcing & Freight Logistics',
    fr: 'IKRAMOVA INVEST | Importation, Pièces OEM & Fret International',
  },
  pageDescription: {
    ar: 'منصة إكراموفا أنفست لاستيراد الملابس والأحذية وقطع الغيار وخدمات الشحن الدولي والمعاينة من مختلف دول العالم.',
    en: 'Global B2B import, wholesale sourcing, OEM spare parts procurement, pre-shipment inspection, and international freight logistics solutions.',
    fr: 'Solutions B2B d’importation, approvisionnement gros textile & chaussures, pièces détachées OEM, inspection usine et fret international.',
  },
  nav: {
    services: { ar: 'الخدمات', en: 'Services', fr: 'Services' },
    tools: { ar: 'حاسبة الشحن وOEM', en: 'Tools & OEM', fr: 'Outils & OEM' },
    process: { ar: 'منهجية العمل', en: 'Process', fr: 'Processus' },
    contact: { ar: 'اتصل بنا', en: 'Contact', fr: 'Contact' },
    requestQuote: { ar: 'اطلب تسعيرة', en: 'Request Quote', fr: 'Demander un Devis' },
  },
  hero: {
    headline: {
      ar: 'توريد مباشر، فحص جودة، وشحن دولي إلى الجزائر',
      en: 'Direct Sourcing, Quality Inspection & Global Freight',
      fr: 'Sourcing Direct, Inspection Usine & Fret International',
    },
    subheadline: {
      ar: 'نربط المستوردين بمصانع موثوقة في الصين، تركيا وأوروبا —\nمع فحص الجودة بالمصدر وإدارة الشحن البحري والجوي.',
      en: 'Direct factory sourcing across China, Turkey, and Europe —\nbacked by origin inspection and end-to-end sea & air freight.',
      fr: 'Approvisionnement direct d’usines en Chine, Turquie et Europe —\navec contrôle qualité sur place et fret maritime ou aérien.',
    },
    primaryCta: {
      ar: 'احسب تكلفة الشحن الآن',
      en: 'Estimate Freight & Quote',
      fr: 'Estimer le Fret & Devis',
    },
    secondaryCta: {
      ar: 'طلب قطع غيار (OEM)',
      en: 'OEM Spare Parts Desk',
      fr: 'Demande Pièces OEM',
    },
    metaLine: {
      ar: 'المسيلة، الجزائر · الصين، تركيا وأوروبا · EXW / FOB / CIF',
      en: "M'Sila, Algeria · China, Turkey & Europe · EXW / FOB / CIF",
      fr: "M'Sila, Algérie · Chine, Turquie & Europe · EXW / FOB / CIF",
    },
  },
  capabilities: {
    kicker: {
      ar: 'الأنشطة الرئيسية',
      en: 'Core Capabilities',
      fr: 'Activités Principales',
    },
    title: {
      ar: 'ثلاث ركائز لعمليات استيراد آمنة ومربحة',
      en: 'Three Operational Pillars for Reliable Trade',
      fr: 'Trois Piliers Opérationnels pour Vos Importations',
    },
    cards: {
      apparel: {
        num: '01.',
        title: {
          ar: 'استيراد الملابس والأحذية بالجملة',
          en: 'Apparel & Footwear Wholesale Import',
          fr: 'Import Gros Prêt-à-Porter & Chaussures',
        },
        desc: {
          ar: 'توريد كميات تجارية من المصانع الأوروبية والتركية والآسيوية مع ضمان مطابقة المقاسات والتعبئة القياسية للتصدير.',
          en: 'Direct factory sourcing across Europe, Turkey, and Asia with verified size assortments, quality grading, and export-ready packaging.',
          fr: 'Approvisionnement direct usine en Europe, Turquie et Asie avec vérification des tailles et emballage export standardisé.',
        },
        bullets: {
          ar: ['ألبسة رجالية ونسائية وأطفال', 'أحذية جلدية ورياضية أوروبية', 'معاينة الكميات قبل الشحن'],
          en: ['Men’s, women’s & youth fashion lots', 'European leather & athletic footwear', 'Pre-loading quantity verification'],
          fr: ['Lots prêt-à-porter homme, femme & enfant', 'Chaussures cuir & sport européennes', 'Vérification des quantités avant chargement'],
        },
        action: {
          ar: 'استعراض الكتالوج ←',
          en: 'Browse Wholesale Catalog →',
          fr: 'Voir le Catalogue Gros →',
        },
      },
      parts: {
        num: '02.',
        title: {
          ar: 'قطع الغيار والمطابقة برقم OEM',
          en: 'Spare Parts & OEM Reference Sourcing',
          fr: 'Pièces de Rechange & Référencement OEM',
        },
        desc: {
          ar: 'توفير قطع غيار أصلية وبديلة للمركبات والآلات الصناعية عبر مطابقة دقيقة لأرقام القطع (OEM) مع فحص تقني في بلد المصدر.',
          en: 'Genuine OEM and Tier-1 aftermarket components for vehicles and industrial machinery sourced by exact OEM part reference.',
          fr: 'Pièces d’origine OEM et adaptables de premier rang pour véhicules et machines industrielles par numéro de référence exact.',
        },
        bullets: {
          ar: ['مطابقة دقيقة برقم القطعة OEM', 'مكونات ميكانيكية وكهربائية', 'تجهيزات وشاحنات وآليات صناعية'],
          en: ['Exact OEM reference cross-matching', 'Mechanical, braking & electrical systems', 'Commercial fleet & industrial machinery'],
          fr: ['Correspondance exacte par numéro OEM', 'Systèmes mécaniques, freinage & électriques', 'Flottes commerciales & engins industriels'],
        },
        action: {
          ar: 'فتح طلب قطع OEM ←',
          en: 'Open OEM Parts Builder →',
          fr: 'Créer une Liste OEM →',
        },
      },
      freight: {
        num: '03.',
        title: {
          ar: 'إدارة الشحن الدولي والمعاينة الفنية',
          en: 'Freight Logistics & Pre-Shipment Inspection',
          fr: 'Fret International & Inspection Avant Expédition',
        },
        desc: {
          ar: 'تقدير شفاف لتكاليف الشحن البحري (LCL وحاويات 20/40 قدم) والشحن الجوي مع تفتيش ميداني للمصانع والمستندات الجمركية.',
          en: 'Transparent sea (LCL & 20ft/40ft FCL) and air cargo management paired with on-site factory inspection and export documentation.',
          fr: 'Gestion du fret maritime (LCL & conteneurs 20/40 pieds) et aérien avec inspection usine sur site et liasse documentaire.',
        },
        bullets: {
          ar: ['حاسبة حسب بلد المنشأ والوزن الحجمي', 'تفتيش السلع قبل غلق الحاوية', 'متابعة من الميناء حتى الوصول'],
          en: ['Origin-based LCL, FCL & volumetric air rates', 'On-site inspection before container sealing', 'Port-to-port & customs coordination'],
          fr: ['Tarifs LCL, conteneurs & fret aérien par origine', 'Contrôle avant scellement du conteneur', 'Coordination portuaire et douanière'],
        },
        action: {
          ar: 'فتح حاسبة الشحن ←',
          en: 'Launch Freight Calculator →',
          fr: 'Ouvrir le Calculateur →',
        },
      },
    },
  },
  tools: {
    kicker: {
      ar: 'أدوات الأعمال التفاعلية',
      en: 'Interactive Trade Desk',
      fr: 'Outils Commerciaux Interactifs',
    },
    title: {
      ar: 'احسب شحنتك أو جهز طلب التوريد مباشرة',
      en: 'Calculate Freight, Build OEM Lists & Inspect Lots',
      fr: 'Calculez Votre Fret & Préparez Vos Commandes',
    },
    tabs: {
      freight: {
        ar: 'حاسبة الشحن والمعاينة',
        en: 'Freight & Container Calculator',
        fr: 'Calculateur Fret & Conteneur',
      },
      oem: {
        ar: 'منشئ طلبات قطع الغيار (OEM)',
        en: 'OEM Spare Parts Request',
        fr: 'Demande Pièces OEM',
      },
      catalog: {
        ar: 'كتالوج الجملة (ملابس وأحذية)',
        en: 'Wholesale Apparel & Shoes',
        fr: 'Catalogue Gros Textile',
      },
    },
    freightForm: {
      origin: {
        ar: 'بلد / ميناء المصدر',
        en: 'Origin Country / Port Hub',
        fr: 'Pays / Port d’Origine',
      },
      mode: {
        ar: 'نمط الشحن',
        en: 'Shipping Mode',
        fr: 'Mode de Transport',
      },
      volume: {
        ar: 'الحجم التقديري (CBM - م³)',
        en: 'Estimated Volume (CBM)',
        fr: 'Volume Estimé (m³ / CBM)',
      },
      weight: {
        ar: 'الوزن الإجمالي (كغ)',
        en: 'Gross Weight (KG)',
        fr: 'Poids Brut (KG)',
      },
      goods: {
        ar: 'وصف البضاعة',
        en: 'Cargo / Goods Description',
        fr: 'Description de la Marchandise',
      },
      goodsPlaceholder: {
        ar: 'مثال: أحذية رياضية، قطع غيار محركات، أقمشة...',
        en: 'e.g. Leather footwear, brake rotors, cotton textiles...',
        fr: 'ex. Chaussures cuir, disques de frein, textiles...',
      },
      inspectionToggle: {
        ar: 'إضافة خدمة المعاينة الفنية وفحص الجودة في بلد المصدر قبل الشحن',
        en: 'Include On-Site Pre-Shipment Factory Inspection & QC Report',
        fr: 'Inclure l’Inspection Technique Usine Avant Embarquement',
      },
      summaryTitle: {
        ar: 'ملخص بيانات الشحنة وطلب التسعيرة',
        en: 'Shipment Specifications Summary',
        fr: 'Récapitulatif Technique d’Expédition',
      },
      billableBasis: {
        ar: 'وحدة الاحتساب اللوجستي',
        en: 'Logistics Billable Basis',
        fr: 'Base Logistique Calculée',
      },
      customsLabel: {
        ar: 'الشحن والتخليص الجمركي',
        en: 'Freight & Customs Clearance',
        fr: 'Fret & Dédouanement',
      },
      customsIncluded: {
        ar: 'مشمول حسب الطلب',
        en: 'Included in Custom Quote',
        fr: 'Inclus sur Devis Dédié',
      },
      inspectionStatusLabel: {
        ar: 'المعاينة الفنية قبل الشحن',
        en: 'Pre-Shipment Inspection',
        fr: 'Inspection Avant Embarquement',
      },
      inspectionYes: {
        ar: 'مطلوبة',
        en: 'Requested',
        fr: 'Demandée',
      },
      inspectionNo: {
        ar: 'غير مضافة',
        en: 'Not Requested',
        fr: 'Non demandée',
      },
      volumetricNote: {
        ar: 'ملاحظة: في الشحن الجوي يُعتمد الوزن الأكبر بين الفعلي والحجمي (CBM × 167 كغ).',
        en: 'Air freight bills on chargeable weight: max(actual KG, CBM × 167 kg).',
        fr: 'Le fret aérien utilise le poids taxable : max(poids réel, m³ × 167 kg).',
      },
      transitEstimate: {
        ar: 'المدة التقديرية للعبور',
        en: 'Estimated Transit Window',
        fr: 'Délai de Transit Estimé',
      },
      days: {
        ar: 'أيام',
        en: 'days',
        fr: 'jours',
      },
      rateStatusTitle: {
        ar: 'التسعيرة الشاملة (الشحن + الجمركة)',
        en: 'All-In Rate (Freight + Customs)',
        fr: 'Tarif Tout Compris (Fret + Douane)',
      },
      rateStatusBadge: {
        ar: 'تسعير خاص يُرسل للعميل مباشرة',
        en: 'Confidential Quote — Sent Directly',
        fr: 'Tarif Confidentiel — Envoyé sur Demande',
      },
      disclaimer: {
        ar: 'نظراً لتغير أسعار الشحن الدولي والرسوم الجمركية بشكل مستمر، يتم تحديد السعر الشامل وإرساله للعميل مباشرة وبسرية تامة عند تقديم الطلب.',
        en: 'Because freight and customs clearance tariffs fluctuate dynamically, final all-inclusive rates are prepared directly by our team and sent privately to the client upon request.',
        fr: 'Les tarifs de fret et de dédouanement évoluant en temps réel, le devis tout compris est établi par notre équipe et transmis confidentiellement sur demande.',
      },
      transferBtn: {
        ar: 'إرسال المواصفات لطلب السعر الخاص',
        en: 'Request Private Rate Quote',
        fr: 'Demander le Tarif Confidentiel',
      },
      whatsappBtn: {
        ar: 'طلب التسعيرة عبر واتساب',
        en: 'Get Quote via WhatsApp',
        fr: 'Devis Rapide via WhatsApp',
      },
    },
    oemForm: {
      subtitle: {
        ar: 'أضف أرقام القطع الأصلية (OEM) أو البديلة وسيقوم فريقنا بالتحقق من التوفر والسعر لدى المصانع المعتمدة.',
        en: 'Add one or more OEM reference numbers below. Our sourcing desk verifies factory availability, lead times, and unit pricing.',
        fr: 'Ajoutez une ou plusieurs références OEM ci-dessous. Notre bureau vérifie la disponibilité usine et les tarifs.',
      },
      partNumber: {
        ar: 'رقم القطعة (OEM)',
        en: 'OEM Part Number',
        fr: 'Numéro de Référence OEM',
      },
      vehicle: {
        ar: 'المركبة / الآلة وسنة الصنع',
        en: 'Vehicle / Machine & Year',
        fr: 'Véhicule / Machine & Année',
      },
      category: {
        ar: 'التصنيف',
        en: 'System Category',
        fr: 'Catégorie Système',
      },
      grade: {
        ar: 'الدرجة المطلوبة',
        en: 'Part Grade',
        fr: 'Qualité Souhaitée',
      },
      qty: {
        ar: 'الكمية',
        en: 'Qty',
        fr: 'Qté',
      },
      addRow: {
        ar: 'إضافة سطر قطعة آخر',
        en: 'Add Another Part Line',
        fr: 'Ajouter une Référence',
      },
      transferBtn: {
        ar: 'إرسال قائمة القطع إلى نموذج التسعير',
        en: 'Send Parts List to Quote Form',
        fr: 'Transférer la Liste au Devis',
      },
      categories: {
        engine: { ar: 'المحرك والتغذية', en: 'Engine & Drivetrain', fr: 'Moteur & Transmission' },
        braking: { ar: 'المكابح والعجلات', en: 'Braking Systems', fr: 'Système de Freinage' },
        suspension: { ar: 'التعليق والتوجيه', en: 'Suspension & Steering', fr: 'Suspension & Direction' },
        electrical: { ar: 'الكهرباء والحساسات', en: 'Electrical & Sensors', fr: 'Électricité & Capteurs' },
        hydraulics: { ar: 'الهيدروليك والآليات', en: 'Industrial Hydraulics', fr: 'Hydraulique Industrielle' },
      } as Record<OemSystemCategory, LocalizedText>,
      grades: {
        genuine: { ar: 'أصلي (Genuine OEM)', en: 'Genuine OEM', fr: 'Origine (Genuine OEM)' },
        aftermarket: { ar: 'بديل درجة أولى (Tier-1)', en: 'Tier-1 Aftermarket', fr: 'Adaptable Premier Rang' },
      } as Record<OemGrade, LocalizedText>,
    },
    catalogView: {
      filterAll: { ar: 'الكل', en: 'All Wholesale Lots', fr: 'Tous les Lots' },
      filterFootwear: { ar: 'الأحذية', en: 'Footwear', fr: 'Chaussures' },
      filterApparel: { ar: 'الملابس', en: 'Apparel', fr: 'Vêtements' },
      moq: { ar: 'الحد الأدنى', en: 'MOQ', fr: 'QMC (MOQ)' },
      sizes: { ar: 'المقاسات', en: 'Size Run', fr: 'Tailles' },
      packaging: { ar: 'التعبئة', en: 'Packing', fr: 'Conditionnement' },
      requestLot: { ar: 'طلب تسعيرة لهذا الصنف', en: 'Request Lot Quote', fr: 'Demander un Devis' },
    },
  },
  process: {
    kicker: {
      ar: 'مسار التنفيذ والمعايير',
      en: 'Execution & Standards',
      fr: 'Méthodologie & Normes',
    },
    title: {
      ar: 'كيف نضمن سلامة بضاعتك من المورد حتى الاستلام',
      en: 'End-to-End Trade Governance from Factory to Port',
      fr: 'Traçabilité Complète de l’Usine au Port de Destination',
    },
    steps: [
      {
        num: '01.',
        image: withBase('assets/aistudio/images_da21202a.jpg'),
        imagePosition: 'object-[center_32%]',
        title: {
          ar: 'تحديد المصادر ومطابقة المواصفات',
          en: 'Verified Sourcing & OEM Matching',
          fr: 'Sourcing Certifié & Correspondance OEM',
        },
        desc: {
          ar: 'تأهيل المصانع وفحص السجل التجاري وعروض الأسعار بنظام EXW أو FOB أو CIF.',
          en: 'Factory vetting, quotation benchmarking, and exact OEM or textile specification confirmation.',
          fr: 'Audit des fournisseurs, comparaison des offres EXW/FOB/CIF et validation technique des références.',
        },
      },
      {
        num: '02.',
        image: withBase('assets/aistudio/pexels-tima-miroshnichenko-6169024_ad1abc4d.jpg'),
        imagePosition: 'object-[center_22%]',
        title: {
          ar: 'المعاينة الفنية في بلد المنشأ',
          en: 'Pre-Shipment Factory Inspection',
          fr: 'Contrôle Qualité Avant Embarquement',
        },
        desc: {
          ar: 'فحص الكميات، الجودة، التغليف، ومطابقة العينات بالصور والتقرير قبل دفع الرصيد النهائي.',
          en: 'Physical count, defect sampling, and packaging inspection documented with photo evidence before container sealing.',
          fr: 'Vérification physique des quantités, conformité et emballage avec rapport photo avant paiement final.',
        },
      },
      {
        num: '03.',
        image: withBase('assets/aistudio/pexels-simon-r-minshall-1673444001-28438249_6ca152d6.jpg'),
        imagePosition: 'object-[center_62%]',
        title: {
          ar: 'حجز الشحن وإعداد الوثائق',
          en: 'Freight Booking & Export Docs',
          fr: 'Réservation Fret & Liasse Documentaire',
        },
        desc: {
          ar: 'تنسيق الشحن البحري LCL/FCL أو الجوي مع الفواتير التجارية وبوليصة الشحن وشهادات المنشأ.',
          en: 'Coordinating LCL/FCL ocean containers or air cargo with commercial invoices, packing lists, and bills of lading.',
          fr: 'Organisation du transport maritime ou aérien avec facture commerciale, liste de colisage et connaissement.',
        },
      },
      {
        num: '04.',
        image: withBase('assets/aistudio/william-william-NndKt2kF1L4-unsplash_0dd295d2.jpg'),
        imagePosition: 'object-[58%_center]',
        title: {
          ar: 'التنسيق الجمركي والتسليم',
          en: 'Customs Coordination & Delivery',
          fr: 'Coordination Douanière & Livraison',
        },
        desc: {
          ar: 'متابعة مستمرة لحالة الحاوية ومرافقة المستورد في إجراءات التخليص حتى الاستلام.',
          en: 'Active shipment tracking and customs clearance documentation handover through final arrival.',
          fr: 'Suivi continu de l’expédition et transmission complète des documents jusqu’à la livraison.',
        },
      },
    ],
    metrics: [
      {
        value: '5 Hubs',
        label: {
          ar: 'مراكز توريد رئيسية (الصين، تركيا، أوروبا، فيتنام، بنغلادش)',
          en: 'Active Sourcing Hubs (China, Turkey, Europe, Vietnam, Bangladesh)',
          fr: 'Pôles d’Approvisionnement (Chine, Turquie, Europe, Vietnam, Bangladesh)',
        },
      },
      {
        value: '20ft / 40ft / LCL',
        label: {
          ar: 'مرونة شحن من 1 م³ جزئي حتى الحاويات الكاملة والشحن الجوي',
          en: 'Flexible Cargo Modes from 1 CBM LCL to Full Containers & Air Express',
          fr: 'Modes Flexibles du Groupage LCL 1 m³ aux Conteneurs Complets & Aérien',
        },
      },
      {
        value: 'EXW · FOB · CIF',
        label: {
          ar: 'عقود تجارية واضحة وفحص جودة موثق قبل الإبحار',
          en: 'Standardized International Incoterms with Documented QC Reports',
          fr: 'Incoterms Internationaux Standardisés avec Rapports QC Documentés',
        },
      },
    ],
  },
  contact: {
    kicker: {
      ar: 'المكتب التجاري',
      en: 'Commercial Desk',
      fr: 'Bureau Commercial',
    },
    title: {
      ar: 'اطلب عرض سعر رسمي أو استشارة استيراد',
      en: 'Request an Official Quote or Trade Consultation',
      fr: 'Demandez un Devis Officiel ou Conseil Import',
    },
    deskTitle: {
      ar: 'بيانات التواصل المباشر',
      en: 'Direct Trade Channels',
      fr: 'Canaux Commerciaux Directs',
    },
    deskDesc: {
      ar: 'فريق IKRAMOVA INVEST يرد على طلبات التسعير التجارية والمطابقة الفنية خلال 24 ساعة عمل.',
      en: 'Our M’Sila commercial desk responds to wholesale quotes, OEM part lists, and freight bookings within 24 business hours.',
      fr: 'Notre bureau commercial de M’Sila traite vos demandes de devis, listes OEM et réservations fret sous 24h ouvrées.',
    },
    emailLabel: {
      ar: 'البريد الإلكتروني',
      en: 'Commercial Email',
      fr: 'Email Commercial',
    },
    whatsappLabel: {
      ar: 'واتساب الاستفسارات التجارية',
      en: 'Commercial WhatsApp',
      fr: 'WhatsApp Commercial',
    },
    addressLabel: {
      ar: 'المقر الرئيسي',
      en: 'Head Office',
      fr: 'Siège Social',
    },
    addressValue: {
      ar: 'رقم 01 حي 38 مسكن، 28000 المسيلة - الجزائر',
      en: "No. 01, 38 Dwellings, 28000 M'Sila, Algeria",
      fr: "N° 01, Cité 38 Logements, 28000 M'Sila, Algérie",
    },
    hoursLabel: {
      ar: 'ساعات العمل',
      en: 'Operating Hours',
      fr: 'Horaires d’Ouverture',
    },
    hoursValue: {
      ar: 'الأحد – الخميس: 08:30 – 17:30',
      en: 'Sun – Thu: 08:30 – 17:30 (CET)',
      fr: 'Dim – Jeu : 08h30 – 17h30',
    },
    form: {
      name: { ar: 'الاسم الكامل', en: 'Full Name', fr: 'Nom Complet' },
      company: {
        ar: 'اسم الشركة / المؤسسة (اختياري)',
        en: 'Company / Business Name (Optional)',
        fr: 'Entreprise / Société (Optionnel)',
      },
      email: { ar: 'البريد الإلكتروني', en: 'Email Address', fr: 'Adresse Email' },
      phone: { ar: 'رقم الهاتف / واتساب', en: 'Phone / WhatsApp Number', fr: 'Téléphone / WhatsApp' },
      service: { ar: 'نوع الخدمة المطلوبة', en: 'Service Category', fr: 'Catégorie de Service' },
      message: {
        ar: 'تفاصيل الطلب، الكميات، أو مواصفات الشحنة',
        en: 'Cargo details, target quantities, or OEM specifications',
        fr: 'Détails de la marchandise, quantités ou références OEM',
      },
      attachedBanner: {
        ar: 'تم إرفاق بيانات من أداة التسعير أعلاه',
        en: 'Attached specifications from Trade Desk tool',
        fr: 'Spécifications jointes depuis l’outil ci-dessus',
      },
      clearAttached: { ar: 'مسح المرفق', en: 'Clear', fr: 'Effacer' },
      submit: {
        ar: 'إرسال طلب العرض الرسمي',
        en: 'Submit Official Quote Request',
        fr: 'Envoyer la Demande de Devis',
      },
      sendWhatsapp: {
        ar: 'إرسال الطلب عبر واتساب',
        en: 'Send via WhatsApp',
        fr: 'Envoyer par WhatsApp',
      },
      submitting: { ar: 'جاري الإرسال...', en: 'Submitting...', fr: 'Envoi en cours...' },
      successTitle: {
        ar: 'تم استلام طلبكم بنجاح',
        en: 'Quote Request Recorded',
        fr: 'Demande Enregistrée',
      },
      successBody: {
        ar: 'رقم المرجع الخاص بكم هو:',
        en: 'Your commercial reference ID is:',
        fr: 'Votre numéro de référence commerciale est :',
      },
      newRequest: {
        ar: 'إرسال طلب جديد',
        en: 'Submit Another Request',
        fr: 'Nouvelle Demande',
      },
      validationError: {
        ar: 'يرجى التأكد من إدخال الاسم، البريد الإلكتروني الصحيح، وتفاصيل الطلب.',
        en: 'Please provide your full name, a valid email address, and request details.',
        fr: 'Veuillez saisir votre nom complet, un email valide et les détails de la demande.',
      },
    },
  },
  footer: {
    tagline: {
      ar: 'حلول B2B متكاملة للاستيراد، توريد الملابس والأحذية، قطع الغيار (OEM)، المعاينة الفنية، والشحن الدولي.',
      en: 'Integrated B2B global sourcing, apparel & footwear wholesale, OEM spare parts procurement, inspection, and international freight management.',
      fr: 'Solutions B2B intégrées : sourcing international, gros textile & chaussures, pièces OEM, inspection usine et fret maritime/aérien.',
    },
    linksTitle: { ar: 'التنقل', en: 'Navigation', fr: 'Navigation' },
    servicesTitle: { ar: 'الخدمات', en: 'Capabilities', fr: 'Activités' },
    copyright: {
      ar: '© 2026 IKRAMOVA INVEST. جميع الحقوق محفوظة.',
      en: '© 2026 IKRAMOVA INVEST. All Rights Reserved.',
      fr: '© 2026 IKRAMOVA INVEST. Tous droits réservés.',
    },
  },
};
