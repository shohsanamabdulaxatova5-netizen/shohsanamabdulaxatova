import {
  CompetencyItem,
  DesignerProfile,
  ProcessStep,
  ProjectCaseStudy,
} from '../types/portfolio';

export const DEFAULT_PROFILE: DesignerProfile = {
  fullName: 'Shohsanam Abdulaxatova',
  brandMark: 'Shohsanam.',
  roleUz: 'Professional UI & UX Dizayner',
  roleEn: 'Professional UI & UX Designer',
  cityUz: "Toshkent, O'zbekiston",
  cityEn: 'Tashkent, Uzbekistan',
  headlineUz: "Raqamli mahsulotlar uchun aniq, qulay va ta'sirchan interfeyslar.",
  headlineEn: 'Clear, human-centered interfaces crafted for modern digital products.',
  bioUz:
    "Foydalanuvchi tadqiqotidan tortib to'liq dizayn tizimlarigacha — murakkab biznes vazifalarini sodda va yoqimli raqamli tajribaga aylantiraman.",
  bioEn:
    'From user research to scalable design systems — transforming complex product workflows into calm, intuitive digital experiences.',
  aboutExtendedUz:
    "Men veb-platformalar, mobil ilovalar va B2B SaaS tizimlari uchun foydalanuvchi tajribasini (UX) loyihalash hamda estetik interfeyslar (UI) yaratishga ixtisoslashganman. Har bir loyihada ma'lumotlarga asoslangan qarorlar, WCAG qulaylik standartlari va dasturchilar uchun toza handoff tizimini ustuvor qo'yaman.",
  aboutExtendedEn:
    'I specialize in product UX architecture and refined UI systems for web platforms, mobile apps, and B2B SaaS products. Every engagement pairs qualitative user research with accessible design tokens and developer-ready Figma specifications.',
  email: 'shohsanamabdulaxatova5@gmail.com',
  studioAddressUz: "Amir Temur shoh ko'chasi 107B, Toshkent",
  studioAddressEn: '107B Amir Temur Avenue, Tashkent',
  portraitUrl: '/src/assets/images/designer_portrait_1795843823915.jpg',
  coordinates: {
    lat: 41.311081,
    lng: 69.240562,
  },
};

export const KEY_METRICS = [
  {
    value: '6+ Yil',
    labelUz: 'Mahsulot dizayni tajribasi',
    labelEn: 'Product design experience',
  },
  {
    value: '42+',
    labelUz: 'Ishga tushirilgan loyihalar',
    labelEn: 'Shipped digital products',
  },
  {
    value: '18',
    labelUz: 'Yaratilgan dizayn tizimlari',
    labelEn: 'Scalable design systems',
  },
  {
    value: '98%',
    labelUz: 'Mijozlar bilan qayta hamkorlik',
    labelEn: 'Client retention & trust',
  },
];

export const CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'finbank-mobile',
    category: 'mobile',
    categoryLabelUz: 'Mobil ilova',
    categoryLabelEn: 'Mobile App',
    titleUz: 'FinBank — Shaxsiy moliya va tezkor o‘tkazmalar ilovasi',
    titleEn: 'FinBank — Personal Banking & Instant Transfers App',
    client: 'FinBank Digital',
    year: '2025',
    durationUz: '8 hafta',
    durationEn: '8 weeks',
    summaryUz:
      'Kundalik to‘lovlar, jamg‘arma maqsadlari va karta boshqaruvini birlashtirgan zamonaviy fintech mobil tajribasi.',
    summaryEn:
      'A unified mobile banking experience streamlining daily payments, savings goals, and multi-currency card controls.',
    challengeUz:
      'Avvalgi versiyada foydalanuvchilar P2P o‘tkazmalarni bajarishda 7 ta ortiqcha qadamdan o‘tardi, bu esa 34% yakunlanmagan tranzaksiyalarga olib kelgan.',
    challengeEn:
      'Users previously navigated 7 redundant steps for P2P transfers, causing a 34% drop-off before transaction confirmation.',
    solutionUz:
      '32 nafar foydalanuvchi bilan o‘tkazilgan usability-testlar asosida o‘tkazma oqimi 2 ta ekranga qisqartirildi va tezkor biometrik tasdiqlash joriy etildi.',
    solutionEn:
      'Based on 32 moderated usability sessions, we condensed transfers into a two-step biometric flow with clear balance hierarchy.',
    impactMetric: '+41%',
    impactLabelUz: 'Tranzaksiyalar yakunlanish ko‘rsatkichi',
    impactLabelEn: 'Completed transfer conversion',
    deliverablesUz: ['UX Tadqiqot', 'iOS va Android UI', 'Interaktiv prototip', 'Figma Tokenlar'],
    deliverablesEn: ['UX Research', 'iOS & Android UI', 'Interactive Prototype', 'Figma Tokens'],
    imageUrl: '/src/assets/images/case_fintech_app_1795843824603.jpg',
    featured: true,
  },
  {
    id: 'nexa-design-system',
    category: 'systems',
    categoryLabelUz: 'Dizayn tizimi',
    categoryLabelEn: 'Design System',
    titleUz: 'Nexa Cloud — Korporativ analitika va dizayn tizimi',
    titleEn: 'Nexa Cloud — Enterprise Analytics & Design System',
    client: 'Nexa Data Labs',
    year: '2025',
    durationUz: '10 hafta',
    durationEn: '10 weeks',
    summaryUz:
      'B2B jamoalar uchun real vaqtli ko‘rsatkichlar paneli hamda 140 dan ortiq komponentdan iborat yagona dizayn kutubxonasi.',
    summaryEn:
      'Real-time B2B telemetry dashboard paired with a 140+ component Figma & React token architecture.',
    challengeUz:
      'Turli mahsulot jamoalari o‘xshash jadvallar va formalarni turlicha uslubda yaratgani sababli ishlab chiqish vaqti 2 baravar cho‘zilgan.',
    challengeEn:
      'Fragmented UI patterns across four product squads doubled engineering handoff time and created visual inconsistencies.',
    solutionUz:
      'WCAG AA kontrastiga mos o‘zgaruvchan ranglar, jadval shablonlari va Storybook hujjatlari bilan yagona Figma kutubxonasi tuzildi.',
    solutionEn:
      'Built a multi-brand Figma variable library with accessible data table primitives and automated developer handoff specs.',
    impactMetric: '2.4x',
    impactLabelUz: 'Yangi interfeyslarni ishlab chiqish tezligi',
    impactLabelEn: 'Faster front-end UI delivery',
    deliverablesUz: ['Design Tokens', '140+ Komponent', 'Data Vizualizatsiya', 'Handoff Qo‘llanma'],
    deliverablesEn: ['Design Tokens', '140+ Components', 'Data Visualization', 'Handoff Docs'],
    imageUrl: '/src/assets/images/case_saas_dashboard_1795843825385.jpg',
  },
  {
    id: 'aeterna-commerce',
    category: 'web',
    categoryLabelUz: 'Veb-platforma',
    categoryLabelEn: 'Web Platform',
    titleUz: 'Aeterna — Minimalistik interyer va keramika e-commerce',
    titleEn: 'Aeterna — Editorial Interiors & Ceramics Storefront',
    client: 'Studio Aeterna',
    year: '2024',
    durationUz: '6 hafta',
    durationEn: '6 weeks',
    summaryUz:
      'Mahsulot fotografiyasi va hikoyasini birinchi o‘ringa qo‘yadigan yuqori konversiyali veb-do‘kon arxitekturasi.',
    summaryEn:
      'An editorial e-commerce storefront balancing calm typography, fast filtering, and frictionless checkout.',
    challengeUz:
      'Mobil qurilmalardan kiruvchi xaridorlar mahsulot o‘lchamlari va yetkazib berish muddatini topishga qiynalgan.',
    challengeEn:
      'Mobile shoppers struggled to locate material dimensions and delivery estimates before reaching checkout.',
    solutionUz:
      'Mahsulot sahifasiga interaktiv o‘lcham taqqoslash bloki va bir bosqichli savat oynasi joylashtirildi.',
    solutionEn:
      'Redesigned product detail pages with inline dimension specs and a distraction-free slide-over cart drawer.',
    impactMetric: '+28%',
    impactLabelUz: 'Savatga qo‘shish va xarid konversiyasi',
    impactLabelEn: 'Add-to-cart & checkout lift',
    deliverablesUz: ['Axborot arxitekturasi', 'Desktop & Mobile Web UI', 'Checkout oqimi'],
    deliverablesEn: ['Information Architecture', 'Responsive Web UI', 'Checkout Flow'],
    imageUrl: '/src/assets/images/case_ecommerce_web_1795843825597.jpg',
  },
  {
    id: 'medibook-wellness',
    category: 'mobile',
    categoryLabelUz: 'Mobil ilova',
    categoryLabelEn: 'Mobile App',
    titleUz: 'MediBook — Shifokor qabuliga yozilish va salomatlik UX',
    titleEn: 'MediBook — Clinic Booking & Daily Wellness Companion',
    client: 'MediBook Health',
    year: '2024',
    durationUz: '7 hafta',
    durationEn: '7 weeks',
    summaryUz:
      'Bemorlar uchun mutaxassis tanlash, bo‘sh vaqtni band qilish va tahlil natijalarini kuzatish ilovasi.',
    summaryEn:
      'Patient-first appointment scheduling and vitals tracking crafted for clarity under stress.',
    challengeUz:
      'Katta yoshli foydalanuvchilar murakkab kalendar va tibbiy atamalar sababli uchrashuvni mustaqil band qila olmagan.',
    challengeEn:
      'Older patients found dense calendar grids and clinical terminology overwhelming when booking visits.',
    solutionUz:
      'Katta shriftli qadam-baqadam qabul ustasi, aniq vaqt kartochkalari va tushunarli belgilash tizimi yaratildi.',
    solutionEn:
      'Introduced a high-legibility step-by-step booking wizard with large tap targets and plain-language summaries.',
    impactMetric: '4.9/5',
    impactLabelUz: 'Foydalanuvchilar qulaylik bahosi',
    impactLabelEn: 'Post-launch usability score',
    deliverablesUz: ['Foydalanuvchi intervyulari', 'Accessibility Audit', 'Mobil UI tizimi'],
    deliverablesEn: ['User Interviews', 'Accessibility Audit', 'Mobile UI Kit'],
    imageUrl: '/src/assets/images/case_health_mobile_1795843825684.jpg',
  },
];

export const DESIGN_PROCESS: ProcessStep[] = [
  {
    number: '01.',
    titleUz: 'Tadqiqot va Biznes Tahlili',
    titleEn: 'Discovery & User Research',
    descriptionUz:
      'Mijoz maqsadlari, raqobatchilar va real foydalanuvchi intervyulari orqali asosiy muammolarni aniqlayman.',
    descriptionEn:
      'Aligning on product goals, conducting stakeholder and user interviews, and mapping core friction points.',
  },
  {
    number: '02.',
    titleUz: 'Axborot Arxitekturasi va Wireframe',
    titleEn: 'Information Architecture & Flows',
    descriptionUz:
      'Foydalanuvchi yo‘li (User Flow) va tezkor skeychlar yordamida eng qisqa hamda mantiqiy navigatsiyani tuzaman.',
    descriptionEn:
      'Structuring user journeys, task flows, and low-fidelity wireframes to validate logic before visual polish.',
  },
  {
    number: '03.',
    titleUz: 'Vizual Dizayn va Dizayn Tizimi',
    titleEn: 'Visual UI & Scalable System',
    descriptionUz:
      'Brend xarakteriga mos tipografiya, rang balansi, komponentlar kutubxonasi va interaktiv Figma prototiplarini yarataman.',
    descriptionEn:
      'Crafting refined typography, accessible color contrast, reusable Figma components, and interactive prototypes.',
  },
  {
    number: '04.',
    titleUz: 'Usability Sinov va Handoff',
    titleEn: 'Usability Testing & Handoff',
    descriptionUz:
      'Real foydalanuvchilarda sinov o‘tkazib, kamchiliklarni tuzataman va dasturchilar uchun mukammal texnik spetsifikatsiya topshiraman.',
    descriptionEn:
      'Validating prototypes with real users, refining edge states, and delivering clean specs for engineering.',
  },
];

export const COMPETENCIES: CompetencyItem[] = [
  {
    areaUz: 'UI Dizayn va Komponent Tizimlari',
    areaEn: 'UI Design & Component Systems',
    tools: 'Figma · Variables · Auto Layout',
    experience: '6+ yil',
  },
  {
    areaUz: 'UX Tadqiqot va Foydalanuvchi Yo‘llari',
    areaEn: 'UX Research & User Flows',
    tools: 'JTBD · User Interviews · FigJam',
    experience: '5+ yil',
  },
  {
    areaUz: 'Interaktiv Prototiplash va Animatsiya',
    areaEn: 'Interactive Prototyping & Motion',
    tools: 'Figma Prototype · Principle · Rive',
    experience: '4+ yil',
  },
  {
    areaUz: 'Veb, Mobil va WCAG Qulaylik Standarti',
    areaEn: 'Responsive Web, iOS/Android & WCAG',
    tools: 'Design Tokens · Contrast AA · Handoff',
    experience: '6+ yil',
  },
];
