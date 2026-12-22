export type ProductModality = 'mri' | 'ct' | 'dr' | 'xray' | 'cathlab' | 'carm' | 'ultrasound' | 'eco';

export interface ProductSpec {
  label: string;
  value: string;
  labelAr?: string;
  valueAr?: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  altAr: string;
  agency?: string;
  agencyAr?: string;
  countryFlag?: string;
}

export interface ProductItem {
  id: string;
  category: string; // backwards compatibility
  categoryLabel: string;
  modality: ProductModality;
  modalityLabel: string;
  modalityLabelAr: string;
  name: string;
  nameAr: string;
  tagline: string;
  taglineAr: string;
  overview: string; // نبذة عن الجهاز
  overviewAr: string;
  description: string;
  descriptionAr?: string;
  mainTask: string;
  mainTaskAr?: string;
  supplier: string;
  country: string;
  specs: ProductSpec[];
  features: string[];
  featuresAr?: string[];
  clinicalApplications: string[];
  clinicalApplicationsAr?: string[];
  image: string;
  gallery?: ProductGalleryImage[];
  featured?: boolean;
}

const BASE = import.meta.env.BASE_URL || '/';

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'All Modalities', labelAr: 'كافة الأجهزة' },
  { id: 'cathlab', label: 'Cath-Lab', labelAr: 'قسطرة القلب والأوعية' },
  { id: 'mri', label: 'MRI Systems', labelAr: 'الرنين المغناطيسي' },
  { id: 'ct', label: 'CT Scanners', labelAr: 'الأشعة المقطعية' },
  { id: 'dr', label: 'Digital Radiography (DR)', labelAr: 'الأشعة الرقمية (DR)' },
  { id: 'xray', label: 'X-Ray Systems', labelAr: 'أنظمة الأشعة السينية' },
  { id: 'carm', label: 'C-Arm', labelAr: 'أجهزة السي آرم والعمليات' },
  { id: 'ultrasound', label: 'Ultrasound', labelAr: 'الموجات فوق الصوتية (السونار)' },
  { id: 'eco', label: 'ECO', labelAr: 'رسم القلب (ECO)' },
] as const;

export const PRODUCTS_DATA: ProductItem[] = [
  // ── 1. MRI SYSTEMS (الرنين المغناطيسي) ──────────────────────────────────
  {
    id: "mri-system",
    category: "radiology",
    categoryLabel: "MRI Systems",
    modality: "mri",
    modalityLabel: "MRI Systems",
    modalityLabelAr: "الرنين المغناطيسي",
    name: "Superconducting 1.5T / 3.0T MRI System",
    nameAr: "نظام الرنين المغناطيسي فائق التوصيل 1.5T / 3.0T",
    tagline: "Zero-Boiloff Superconducting Clinical Magnetic Resonance Suite",
    taglineAr: "منظومة رنين مغناطيسي فائقة التوصيل بدون فقد للهيليوم",
    overview: "A premier clinical MRI solution providing exceptional soft-tissue differentiation, silent sequence technology, and comprehensive multi-channel phased array coil architectures. Engineered for high-throughput diagnostic centers and major teaching hospitals across Egypt, minimizing helium replenishment while delivering rapid neurological, musculoskeletal, abdominal, and cardiac protocols.",
    overviewAr: "نظام تصوير بالرنين المغناطيسي فائق التوصيل يقدم تمايزاً استثنائياً في الأنسجة الرخوة مع تقنيات المسح الصامت ومجموعة كاملة من ملفات الاستقبال متعددة القنوات. مصمم خصيصاً للمراكز التشخيصية والمستشفيات الكبرى في مصر، مع تكنولوجيا Zero-Boiloff لانعدام تبخر الهيليوم وسرعة فائقة في فحوصات المخ والأعصاب، العظام، والقلب.",
    description: "Premium superconducting MRI scanner delivering crisp tissue contrast, silent scanning technology, and rapid neurological and musculoskeletal acquisition sequences.",
    descriptionAr: "جهاز رنين مغناطيسي فائق التوصيل يقدم تبايناً مذهلاً للأنسجة مع تقنيات المسح الصامت وفحوصات سريعة للأعصاب والعظام.",
    mainTask: "High-contrast tissue imaging for neurological, spinal, and musculoskeletal diagnostics.",
    mainTaskAr: "التصوير التشخيصي الدقيق للأنسجة الرخوة، الأعصاب، العمود الفقري، والعظام.",
    supplier: "Suzhou Lonwin Medical Systems Co. (China)",
    country: "China",
    specs: [
      { label: "Magnetic Field Strength", value: "1.5T / 3.0T Superconducting", labelAr: "شدة المجال المغناطيسي", valueAr: "1.5 تسلا / 3.0 تسلا فائق التوصيل" },
      { label: "Bore Diameter", value: "70 cm Ergonomic Wide Bore", labelAr: "قطر النفق الداخلي", valueAr: "70 سم متسع لراحة المريض" },
      { label: "Gradient System", value: "45 mT/m @ 200 T/m/s Slew Rate", labelAr: "قوة التدرج وسرعة التغير", valueAr: "45 ميلي تسلا/متر بمعدل 200 تسلا/متر/ثانية" },
      { label: "Helium Technology", value: "Zero-Boiloff Cryostat Architecture", labelAr: "استهلاك الهيليوم", valueAr: "تقنية Zero-Boiloff منعدمة الفقد" },
      { label: "RF Channels", value: "32 / 64 Independent RF Receive Channels", labelAr: "قنوات التردد الراديوي", valueAr: "32 / 64 قناة استقبال مستقلة" },
      { label: "Patient Table Load", value: "250 kg Motorized Precision Floating Table", labelAr: "حمولة طاولة الفحص", valueAr: "250 كجم بتحكم كهربائي دقيق" },
    ],
    features: [
      "Deep learning image reconstruction and accelerated acquisition sequences",
      "Ultra-wide 70cm patient bore dramatically reducing claustrophobia",
      "Acoustic noise reduction technology lowering sound pressure by up to 90%",
      "Whole-body multi-channel phased array coil set included",
    ],
    featuresAr: [
      "خوارزميات التعلم العميق لإعادة بناء الصور وتسريع الفحوصات",
      "نفق واسع بقطر 70 سم يقلل من رهاب الأماكن المغلقة لدى المرضى",
      "تقنية كتم الصوت المتقدمة تخفض الضوضاء بنسبة تصل إلى 90%",
      "طقم متكامل من كويلات الاستقبال متعددة القنوات للجسم بالكامل",
    ],
    clinicalApplications: [
      "Neuro: Brain perfusion, diffusion tensor imaging (DTI), functional MRI (fMRI)",
      "Musculoskeletal: High-resolution cartilage, cruciate ligaments, joint biomechanics",
      "Abdomen & Pelvis: Dynamic multiphase liver, MRCP bile duct, multiparametric prostate",
      "Cardiology: Myocardial viability, delayed enhancement, cardiac flow dynamics",
    ],
    clinicalApplicationsAr: [
      "الأعصاب والمخ: تروية الدماغ، مسارات الألياف العصبية DTI، والرنين الوظيفي",
      "العظام والمفاصل: فحص دقيق للغضاريف، الأربطة الصليبية، وإصابات الملاعب",
      "الباطنة والحوض: تصوير الكبد الديناميكي، قنوات المرارة MRCP، وأورام البروستاتا",
      "القلب: كفاءة عضلة القلب، قياس التدفقات الحجمية، والتقييم الحركي السينمائي",
    ],
    image: `${BASE}images/products/lonwin-supervan-15t-1.png?v=2`,
    gallery: [
      {
        src: `${BASE}images/products/lonwin-supervan-15t-1.png?v=2`,
        alt: "Lonwin SuperVan 1.5T Superconducting MRI System — Full Gantry View",
        altAr: "جهاز الرنين المغناطيسي فائق التوصيل SuperVan 1.5T — الصين Lonwin",
        agency: "China — Lonwin",
        agencyAr: "الصين — Lonwin",
        countryFlag: "🇨🇳",
      },
      {
        src: `${BASE}images/products/lonwin-supervan-15t-2.png`,
        alt: "Lonwin SuperVan 1.5T MRI — MUSIC Coils & Clinical Workflow",
        altAr: "نظام الرنين المغناطيسي SuperVan 1.5T وملفات التصوير — الصين Lonwin",
        agency: "China — Lonwin",
        agencyAr: "الصين — Lonwin",
        countryFlag: "🇨🇳",
      },
    ],
    featured: true,
  },

  // ── 2. CT SCANNERS (الأشعة المقطعية) ───────────────────────────────────
  {
    id: "diagnostic-ct-scanner",
    category: "radiology",
    categoryLabel: "CT Scanners",
    modality: "ct",
    modalityLabel: "CT Scanners",
    modalityLabelAr: "الأشعة المقطعية",
    name: "Multi-Slice Diagnostic CT Scanner (64 / 128 / 256 Slice)",
    nameAr: "جهاز الأشعة المقطعية متعدد المقاطع (64 / 128 / 256 شريحة)",
    tagline: "Ultra-Fast Volumetric Imaging with Low-Dose Iterative Reconstruction",
    taglineAr: "تصوير حجمي فائق السرعة مع بروتوكولات خفض الجرعة الإشعاعية",
    overview: "High-speed computed tomography scanner equipped with advanced ceramic scintillation detectors and dual-domain iterative reconstruction algorithms. Engineered for ultra-fast trauma triage, comprehensive coronary CT angiography, and pediatric protocols at dramatically minimized X-ray dose levels across healthcare institutions in Egypt.",
    overviewAr: "جهاز أشعة مقطعية فائق السرعة مزود بكواشف خزفية متطورة وتقنيات إعادة البناء التكراري لخفض الجرعة. صُمم لإجراء فحوصات الطوارئ والحوادث في أجزاء من الثانية، وقسطرة الشرايين التاجية غير التداخلية، وتصوير الأطفال بأقل جرعة إشعاعية ممكنة في المستشفيات المصرية.",
    description: "Multi-slice diagnostic CT scanner delivering sub-millimeter isotropic resolution, low radiation dose protocols, and ultra-fast volumetric acquisition.",
    descriptionAr: "جهاز مقطعية تشخيصي عالي السرعة يوفر دقة متناهية وبروتوكولات متطورة لخفض الجرعة الإشعاعية ومسح حجمي فوري.",
    mainTask: "Cardiovascular angiography, acute trauma evaluation, oncology, and whole-body CT.",
    mainTaskAr: "تصوير الشرايين والقلب، تقييم الطوارئ والحوادث، الأورام، والمسح الحجمي الكامل للجسم.",
    supplier: "SinoVision (China) / Angel (China)",
    country: "China",
    specs: [
      { label: "Slice Acquisition", value: "64 / 128 / 256 Slices per Gantry Rotation", labelAr: "عدد المقاطع", valueAr: "64 / 128 / 256 شريحة في الدورة الواحدة" },
      { label: "Rotation Speed", value: "0.28 to 0.35 Seconds 360° Full Rotation", labelAr: "سرعة الدوران", valueAr: "0.28 إلى 0.35 ثانية لدورة كاملة 360 درجة" },
      { label: "Gantry Aperture", value: "75 to 80 cm Ultra-Large Bore", labelAr: "فتحة الجانتري", valueAr: "75 إلى 80 سم متسعة لحالات الطوارئ والتداخلات" },
      { label: "X-Ray Generator", value: "80 kW to 100 kW High Frequency", labelAr: "مولد الأشعة", valueAr: "80 إلى 100 كيلوواط عالي التردد" },
      { label: "Tube Heat Capacity", value: "8.0 MHU Heavy Duty Anode", labelAr: "السعة الحرارية للأنبوبة", valueAr: "8.0 مليون وحدة حرارية لتحمل ضغط العمل الشاق" },
      { label: "Dose Reduction", value: "AI Iterative Reconstruction (up to 80% reduction)", labelAr: "خفض الجرعة", valueAr: "ذكاء اصطناعي لخفض الإشعاع بنسبة تصل إلى 80%" },
    ],
    features: [
      "Sub-millimeter 0.31mm spatial resolution for crystal-clear fine anatomical detail",
      "Automated coronary artery motion freezing and plaque analysis algorithms",
      "Dual-energy spectral CT capabilities for tissue characterization and gout evaluation",
      "Instant 3D multi-planar reconstruction (MPR) and volume rendering at acquisition console",
    ],
    featuresAr: [
      "دقة مكانية تحت مليمترية (0.31 مم) لإظهار أدق التفاصيل التشريحية للأنسجة",
      "تثبيت آلي لحركة شرايين القلب وتحليل تكلسات وانسدادات الأوعية الدموية",
      "تقنية الطاقة المزدوجة (Dual Energy) لتمييز الأنسجة وتحليل النقرس والحصوات",
      "إعادة بناء فورية ثلاثية الأبعاد (3D MPR & VR) مباشرة على وحدة التحكم",
    ],
    clinicalApplications: [
      "Cardiology: Coronary CTA, calcium scoring, bypass graft patency",
      "Trauma & ER: Whole-body rapid polytrauma and intracranial hemorrhage triage",
      "Chest & Oncology: Low-dose lung screening, pulmonary embolism angiography",
      "Abdomen: Triphasic liver and renal vascular anatomical mapping",
    ],
    clinicalApplicationsAr: [
      "القلب والأوعية: قسطرة الشرايين التاجية المقطعية، نقاط الكالسيوم، ومسارات الوصلات",
      "الطوارئ والحوادث: مسح فوري شامل لإصابات الحوادث ونزيف المخ في ثوانٍ معدودة",
      "الصدر والأورام: مسح الرئة منخفض الجرعة وتصوير الجلطات الرئوية السريعة",
      "الباطنة: تصوير ثلاثي المراحل للكبد والكلى والتروية الدموية الدقيقة",
    ],
    image: `${BASE}images/products/sinovision-alphact-378-64-ct.jpg`,
    gallery: [
      {
        src: `${BASE}images/products/sinovision-alphact-378-64-ct.jpg`,
        alt: "SinoVision AlphaCT 378 — 64-Slice Diagnostic CT Scanner",
        altAr: "جهاز الأشعة المقطعية SinoVision AlphaCT 378 (64 شريحة) — الصين SinoVision",
        agency: "China — SinoVision",
        agencyAr: "الصين — SinoVision",
        countryFlag: "🇨🇳",
      },
      {
        src: `${BASE}images/products/sinovision-alphact-518-128-ct.jpg`,
        alt: "SinoVision AlphaCT 518 — 128-Slice Diagnostic CT Scanner",
        altAr: "جهاز الأشعة المقطعية SinoVision AlphaCT 518 (128 شريحة) — الصين SinoVision",
        agency: "China — SinoVision",
        agencyAr: "الصين — SinoVision",
        countryFlag: "🇨🇳",
      },
      {
        src: `${BASE}images/products/sinovision-alphact-868-256-ct.jpg`,
        alt: "SinoVision AlphaCT 868 — 256-Slice Wide-Bore CT Scanner",
        altAr: "جهاز الأشعة المقطعية SinoVision AlphaCT 868 (256 شريحة) — الصين SinoVision",
        agency: "China — SinoVision",
        agencyAr: "الصين — SinoVision",
        countryFlag: "🇨🇳",
      },
      {
        src: `${BASE}images/products/siemens-somatom-go-top-128-ct.jpg`,
        alt: "128-Slice High-Speed Diagnostic CT Scanner",
        altAr: "جهاز الأشعة المقطعية التشخيصي عالي السرعة (128 شريحة)",
      },
      {
        src: `${BASE}images/products/philips-incisive-ct.jpg`,
        alt: "64 / 128-Slice Multi-Slice Volumetric CT Scanner",
        altAr: "جهاز الأشعة المقطعية متعدد المقاطع (64 / 128 شريحة)",
      },
    ],
    featured: true,
  },

  // ── 3. DIGITAL RADIOGRAPHY (DR) ────────────────────────────────────────
  {
    id: "digital-radiography-dr",
    category: "radiology",
    categoryLabel: "Digital Radiography (DR) Systems",
    modality: "dr",
    modalityLabel: "Digital Radiography (DR)",
    modalityLabelAr: "الأشعة الرقمية (DR)",
    name: "Ceiling-Suspended & Floor-Mounted Digital Radiography (DR) Suites",
    nameAr: "منظومة الأشعة الرقمية (DR)",
    tagline: "Automated Motorized Auto-Tracking Suite with Dual Wireless CsI Detectors",
    taglineAr: "منظومة أشعة رقمية آلية الحركة بكواشف لاسلكية عالية الحساسية",
    overview: "Fully motorized digital radiography system with robotic auto-positioning, synchronized tube-detector tracking, and high-sensitivity Cesium Iodide (CsI) wireless flat panel detectors. Engineered to handle continuous patient traffic in hospital emergency departments, outpatient clinics, and orthopedic facilities throughout Egypt.",
    overviewAr: "منظومة تصوير إشعاعي رقمية متكاملة مدعومة بالتتبع الآلي المتزامن بين الأنبوبة والكاشف، وكواشف فوسفات السيزيوم (CsI) اللاسلكية فائقة الحساسية. مصممة لتحمل ضغط العمل المكثف في مستشفيات الطوارئ، العيادات الخارجية، ومراكز جراحة العظام في مصر.",
    description: "Fully automated high-frequency digital radiography suite featuring wireless CsI flat panel detectors, motorized synchronized positioning, and rapid PACS integration.",
    descriptionAr: "منظومة تصوير رقمي مؤتمتة بالكامل، مزودة بكواشف لاسلكية وتحريك آلي متزامن.",
    mainTask: "General skeletal, chest, abdominal, and emergency orthopedic radiography.",
    mainTaskAr: "تصوير العظام، الصدر، البطن، وطوارئ الكسور والإصابات بدقة رقمية فورية.",
    supplier: "Radmedix (USA) / InnoCare (Taiwan)",
    country: "USA & Taiwan",
    specs: [
      { label: "Detector Technology", value: "Wireless Cesium Iodide (CsI) Flat Panel Detector", labelAr: "تقنية الكاشف", valueAr: "كاشف مسطح لاسلكي من يوديد السيزيوم (CsI)" },
      { label: "Active Detector Area", value: "43 x 43 cm (17 x 17 in) Large Field of View", labelAr: "مساحة الكاشف", valueAr: "43 × 43 سم (17 × 17 بوصة) تغطية كاملة" },
      { label: "High-Frequency Generator", value: "50 kW to 80 kW / 150 kV Output", labelAr: "مولد الأشعة", valueAr: "50 إلى 80 كيلوواط عالي التردد حتى 150 ك.ف" },
      { label: "Positioning System", value: "Robotic Auto-Tracking with Motorized Travel", labelAr: "نظام الحركة", valueAr: "تتبع آلي متزامن وتحريك كهربائي ذكي بالكامل" },
      { label: "Image Preview Time", value: "< 2.5 Seconds from Exposure to Display", labelAr: "سرعة ظهور الصورة", valueAr: "أقل من 2.5 ثانية من وقت التعريض للشاشة" },
      { label: "Tabletop Weight Capacity", value: "250 kg Heavy-Duty Carbon Fiber Table", labelAr: "حمولة الطاولة", valueAr: "250 كجم كربون فايبر منخفض التوهين" },
    ],
    features: [
      "Automated single-touch exam protocol selection adjusting tube angle and SID",
      "Dose Area Product (DAP) meter built into collimator for exact radiation auditing",
      "Full spine and long leg automated digital image stitching software",
      "Grid suppression algorithms allowing grid-free low-dose pediatric exposures",
    ],
    featuresAr: [
      "اختيار الوضعيات بلمسة واحدة مع ضبط آلي لزاوية الأنبوبة والمسافة SID",
      "مقياس DAP مدمج لحساب ومراقبة الجرعة الإشعاعية بدقة طبية معتمدة",
      "برمجيات التجميع الرقمي الآلي (Stitching) للعمود الفقري والأطراف الطويلة",
      "خوارزميات تصوير بدون شبكة تمنح الأطفال أدنى جرعة إشعاعية ممكنة",
    ],
    clinicalApplications: [
      "Chest: Routine lung screening and occupational health checks",
      "Orthopedics: Standing weight-bearing joints, spine stitching, fractures",
      "Abdomen: KUB diagnostics, acute abdomen evaluations",
      "Pediatrics: Tailored ultra-low mAs infant imaging",
    ],
    clinicalApplicationsAr: [
      "الصدر: الفحص الدوري للرئتين والشهادات الطبية المهنية",
      "العظام: تصوير المفاصل تحت الحمل الحركي، قياس استقامة العمود الفقري، والكسور",
      "المسالك والبطن: فحص الكلى والمسالك KUB وحالات البطن الحادة",
      "الأطفال: بروتوكولات مخصصة بجرعات إشعاعية متناهية الصغر لحماية الصغار",
    ],
    image: `${BASE}images/products/dr-radmedix-usa.png`,
    gallery: [
      {
        src: `${BASE}images/products/dr-radmedix-usa.png`,
        alt: "Radmedix radiography acquisition and display system",
        altAr: "نظام التحكم والعرض للأشعة من Radmedix",
        agency: "USA — Radmedix",
        agencyAr: "الولايات المتحدة — Radmedix",
      },
      {
        src: `${BASE}images/products/dr-innocare-taiwan-1.png`,
        alt: "InnoCare Taiwan Flat Panel DR Detector — Front View",
        altAr: "كاشف الأشعة الرقمية المسطح (الواجهة الأمامية) — تايوان InnoCare",
        agency: "Taiwan — InnoCare",
        agencyAr: "تايوان — InnoCare",
        countryFlag: "🇹🇼",
      },
      {
        src: `${BASE}images/products/dr-innocare-taiwan-2.png`,
        alt: "InnoCare Taiwan Flat Panel DR Detector — Rear Housing",
        altAr: "كاشف الأشعة الرقمية المسطح (الواجهة الخلفية) — تايوان InnoCare",
        agency: "Taiwan — InnoCare",
        agencyAr: "تايوان — InnoCare",
        countryFlag: "🇹🇼",
      },
      {
        src: `${BASE}images/products/dr-innocare-taiwan-3.png`,
        alt: "InnoCare Taiwan Flat Panel DR Detector — Ultra-Slim Side Profile",
        altAr: "التصميم الجانبي فائق النحافة للكاشف — تايوان InnoCare",
        agency: "Taiwan — InnoCare",
        agencyAr: "تايوان — InnoCare",
        countryFlag: "🇹🇼",
      },
      {
        src: `${BASE}images/products/dr-innocare-taiwan-4.png`,
        alt: "InnoCare Taiwan Flat Panel X-Ray Sensor — Perspective View",
        altAr: "مستشعر اللوح الرقمي المسطح للأشعة — تايوان InnoCare",
        agency: "Taiwan — InnoCare",
        agencyAr: "تايوان — InnoCare",
        countryFlag: "🇹🇼",
      },
    ],
    featured: true,
  },

  // ── 4. X-RAY ────────────────────────────────────────────────────────────
  {
    id: "xray-systems",
    category: "radiology",
    categoryLabel: "X-Ray Systems",
    modality: "xray",
    modalityLabel: "X-Ray Systems",
    modalityLabelAr: "أنظمة الأشعة السينية",
    name: "X-Ray Radiography Systems",
    nameAr: "أنظمة التصوير بالأشعة السينية",
    tagline: "Radiography Solutions for Diagnostic Imaging Departments",
    taglineAr: "حلول التصوير لقسم الأشعة التشخيصية",
    overview: "X-ray radiography systems for routine diagnostic imaging in hospitals and medical centers. The gallery presents available room and equipment configurations.",
    overviewAr: "أنظمة أشعة للتصوير التشخيصي الروتيني في المستشفيات والمراكز الطبية. تعرض الصور نماذج لتجهيزات الغرف وتكوينات الأجهزة المتاحة.",
    description: "X-ray equipment for routine chest, skeletal, and diagnostic radiography workflows.",
    descriptionAr: "أجهزة أشعة لفحوصات الصدر والعظام والتصوير التشخيصي الروتيني.",
    mainTask: "Routine diagnostic radiography for chest, skeletal, and other examinations.",
    mainTaskAr: "الفحوصات التشخيصية الروتينية للصدر والعظام ومختلف أجزاء الجسم.",
    supplier: "Nour Medical",
    country: "Egypt",
    specs: [
      { label: "Modality", value: "X-Ray Radiography", labelAr: "نوع التصوير", valueAr: "الأشعة السينية" },
      { label: "Configurations", value: "Room-Based Radiography Systems", labelAr: "التكوينات", valueAr: "أنظمة أشعة داخل الغرف" },
      { label: "Clinical Use", value: "Routine Diagnostic Imaging", labelAr: "الاستخدام الطبي", valueAr: "التصوير التشخيصي الروتيني" },
    ],
    features: [
      "Radiography configurations for hospital and medical-center imaging rooms",
      "Solutions for routine chest and skeletal examinations",
      "Equipment options can be tailored to facility workflow and room requirements",
    ],
    featuresAr: [
      "تكوينات مناسبة لغرف التصوير في المستشفيات والمراكز الطبية",
      "حلول لفحوصات الصدر والعظام الروتينية",
      "إمكانية اختيار التجهيزات بما يلائم سير العمل ومتطلبات الغرفة",
    ],
    clinicalApplications: [
      "Chest and thoracic imaging",
      "Skeletal and orthopedic examinations",
      "Diagnostic radiography",
    ],
    clinicalApplicationsAr: [
      "تصوير الصدر والقفص الصدري",
      "فحوصات العظام والكسور",
      "التصوير التشخيصي",
    ],
    image: `${BASE}images/products/angel-wr-3d-system.jpg`,
    gallery: [
      {
        src: `${BASE}images/products/angel-wr-3d-system.jpg`,
        alt: "Angel WR-3D Weight-Bearing 3D Cone-Beam CT System",
        altAr: "جهاز التصوير المقطعي ثلاثي الأبعاد أثناء الوقوف WR-3D — الصين Angel",
        agency: "China — Angel",
        agencyAr: "الصين — Angel",
        countryFlag: "🇨🇳",
      },
      {
        src: `${BASE}images/products/xray-general-radiography-01.jpg`,
        alt: "Radiography room with X-ray equipment",
        altAr: "غرفة أشعة مجهزة بجهاز تصوير",
      },
      {
        src: `${BASE}images/products/xray-general-radiography-02.jpg`,
        alt: "Floor-mounted radiography system",
        altAr: "نظام أشعة مثبت على الأرض",
      },
      {
        src: `${BASE}images/products/xray-general-radiography-03.jpg`,
        alt: "Clinical X-ray examination in progress",
        altAr: "فحص سريري باستخدام الأشعة السينية",
      },
      {
        src: `${BASE}images/products/xray-general-radiography-04.jpg`,
        alt: "Radiography room and examination table",
        altAr: "غرفة أشعة وطاولة الفحص",
      },
      {
        src: `${BASE}images/products/xray-general-radiography-05.jpg`,
        alt: "Radiography system in a diagnostic imaging room",
        altAr: "نظام أشعة في غرفة تصوير تشخيصي",
      },
    ],
    featured: true,
  },

  // ── 5. CATH-LAB (قسطرة القلب والأوعية الدموية) ─────────────────────────
  {
    id: "cath-lab-angiography",
    category: "radiology",
    categoryLabel: "Cath-Lab Systems",
    modality: "cathlab",
    modalityLabel: "Cath-Lab",
    modalityLabelAr: "قسطرة القلب والأوعية",
    name: "Interventional Cardiovascular & Angiography Cath-Lab Suite",
    nameAr: "منظومة قسطرة القلب والأوعية الدموية التداخلية (Cath-Lab)",
    tagline: "High-Precision Single-Plane Cardiovascular Angiography Suite",
    taglineAr: "منظومة قسطرة قلبية أحادية المستوى فائقة الدقة للجراحات التداخلية",
    overview: "Turnkey interventional cardiovascular angiography laboratory designed for precision coronary intervention, structural heart procedures, and peripheral endovascular surgery. Equipped with high-DQE dynamic flat panel detector, liquid-metal bearing tube, and live stent enhancement tools ensuring zero-downtime reliability in Egyptian cardiac centers.",
    overviewAr: "وحدة قسطرة قلبية وأوعية دموية تداخلية متكاملة مخصصة لعمليات الشرايين التاجية، أمراض صمامات القلب الهيكلية، وجراحات الأوعية الدموية الطرفية. مزودة بكاشف ديناميكي عالي الكفاءة، أنبوبة أشعة ذات تبريد مستمر، وتقنيات إظهار الدعامات الحية لضمان استمرارية العمل على مدار الساعة في مراكز القلب المصرية.",
    description: "Dedicated single-plane cardiovascular catheterization laboratory providing crystal-clear fluoroscopic imaging, real-time stent visualization, and high heat capacity tubes.",
    descriptionAr: "وحدة قسطرة قلبية وأوعية دموية متطورة، توفر تصويرًا فلوروسكوبيًا فائق الوضوح وتقنيات إظهار الدعامات اللحظية.",
    mainTask: "Coronary angioplasty, stenting, pacemaker implantation, and peripheral vascular interventions.",
    mainTaskAr: "توسيع وتركيب دعامات الشرايين التاجية، زراعة منظمات ضربات القلب، وقسطرة الأوعية الطرفية.",
    supplier: "Global Interventional Partners",
    country: "International Technology",
    specs: [
      { label: "Flat Panel Detector", value: "30 x 30 cm / 20 x 20 cm Solid-State Dynamic Panel", labelAr: "الكاشف الديناميكي", valueAr: "30 × 30 سم / 20 × 20 سم كاشف ديناميكي فائق الوضوح" },
      { label: "High-Power Generator", value: "100 kW Constant Potential High-Frequency", labelAr: "مولد الطاقة", valueAr: "100 كيلوواط عالي التردد بجهد مستمر فائق الاستقرار" },
      { label: "Liquid Metal Tube", value: "High Continuous Dissipation Liquid-Metal Bearing Tube", labelAr: "تقنية أنبوبة الأشعة", valueAr: "أنبوبة بمحامل معدنية سائلة لتبريد لحظي مستمر" },
      { label: "Fluoroscopy Modes", value: "Pulsed Fluoroscopy from 7.5 to 30 pulses/sec", labelAr: "أنماط الفلوروسكوبي", valueAr: "نبضات متغيرة من 7.5 إلى 30 نبضة/ثانية لتوفير الإشعاع" },
      { label: "C-Arm Gantry Motion", value: "Floor-Mounted or Ceiling-Suspended Isocentric Gantry", labelAr: "حركة القوس C", valueAr: "قوس متساوي المركز بحركة محورية سريعة" },
      { label: "Catheterization Table", value: "Floating Carbon-Fiber Table with 4-Way Power Float", labelAr: "طاولة القسطرة", valueAr: "طاولة كربون فايبر طافية في 4 اتجاهات بحمولة 250 كجم" },
    ],
    features: [
      "Live stent enhancement visualization during coronary deployment",
      "Real-time roadmapping and vessel overlay for navigation through complex tortuous arteries",
      "Sub-second emergency gantry park and CPR table quick-release safety mechanisms",
      "Comprehensive radiation protection shielding package including ceiling and under-table lead aprons",
    ],
    featuresAr: [
      "تقنية إظهار وتأكيد فتح الدعامات في الشرايين التاجية لحظياً",
      "رسم خرائط الأوعية الحية (Roadmapping) لتسهيل توجيه القساطر في الشرايين الصعبة",
      "وضع الطوارئ السريع للإخلاء ونظام تحرير الطاولة الفوري للإنعاش القلبي CPR",
      "حزمة متكاملة للحماية من الإشعاع تشمل الستائر الرصاصية العلوية والسفلية",
    ],
    clinicalApplications: [
      "Interventional Cardiology: Primary PCI, bifurcation lesions, CTO interventions",
      "Electrophysiology: Diagnostic EP studies, pacemaker & ICD implantation",
      "Peripheral Vascular: Carotid stenting, iliac & femoral angioplasty, EVAR",
      "Interventional Radiology: Transarterial chemoembolization (TACE), uterine fibroid embolization",
    ],
    clinicalApplicationsAr: [
      "قسطرة القلب التداخلية: علاج الجلطات الحادة PCI، وانسدادات الشرايين المزمنة CTO",
      "كهرباء القلب: دراسات كهروفسيولوجية، زراعة منظمات وصدمات القلب ICD",
      "الأوعية الدموية الطرفية: دعامات الشريان السباتي، توسيع شرايين الساقين، وإصلاح تمدد الأبهر",
      "الأشعة التداخلية: الحقن الكيماوي لشرايين الأورام TACE وقسطرة ألياف الرحم",
    ],
    image: `${BASE}images/products/philips-azurion-5-cathlab.jpg`,
    gallery: [
      {
        src: `${BASE}images/products/philips-azurion-5-cathlab.jpg`,
        alt: "Single-Plane Cardiovascular Cath-Lab Suite",
        altAr: "وحدة قسطرة القلب والأوعية الدموية أحادية المستوى",
      },
      {
        src: `${BASE}images/products/philips-azurion-7-biplane-cathlab.jpg`,
        alt: "Biplane Image-Guided Therapy Cath-Lab Suite",
        altAr: "وحدة قسطرة القلب والأوعية الدموية ثنائية المستوى",
      },
      {
        src: `${BASE}images/products/philips-azurion-flexarm-cathlab.jpg`,
        alt: "Ceiling-Mounted Flex-Arm Interventional Angiography Suite",
        altAr: "وحدة قسطرة الأوعية التداخلية بذراع مرن معلق بالسقف",
      },
      {
        src: `${BASE}images/products/siemens-artis-icono-ceiling-cathlab.jpg`,
        alt: "Ceiling-Suspended Angiography Cath-Lab Suite",
        altAr: "وحدة قسطرة القلب والأوعية الدموية المعلقة بالسقف",
      },
    ],
    featured: true,
  },

  // ── 5. C-ARM SYSTEMS (أجهزة الأشعة التداخلية والعمليات) ──────────────────
  {
    id: "surgical-c-arm",
    category: "radiology",
    categoryLabel: "C-Arm Systems",
    modality: "carm",
    modalityLabel: "C-Arm",
    modalityLabelAr: "أجهزة السي آرم والعمليات",
    name: "High-Definition Mobile Surgical C-Arm System",
    nameAr: "جهاز الأشعة التداخلية والعمليات المتنقل (C-Arm)",
    tagline: "Agile Intraoperative Fluoroscopy with High-DQE Flat Panel Technology",
    taglineAr: "تصوير فلوروسكوبي جراحي عالي الدقة داخل غرف العمليات",
    overview: "High-definition mobile surgical C-arm system engineered for demanding intraoperative visualization in orthopedic trauma, spine instrumentation, pain management, and vascular surgery. Features ultra-smooth orbital rotation, low radiation pulse fluoroscopy, and a dual-monitor medical workstation easily sanitized for sterile theatre environments.",
    overviewAr: "جهاز سي-آرم جراحي متنقل عالي الوضوح مصمم خصيصاً للرؤية الإشعاعية الدقيقة داخل غرف العمليات لجراحات العظام، تثبيت فقرات العمود الفقري، علاج الألم، وجراحات الأوعية الدموية. يتميز بدوران قوسي سلس للغاية، فلوروسكوبي نبضي منخفض الإشعاع، وعربة شاشات طبية مزدوجة معقمة وسهلة التنقل.",
    description: "Agile high-definition mobile surgical C-arm with high dynamic range flat panel detector, orbital rotation, and pulsed fluoroscopy designed for operating theatres.",
    descriptionAr: "جهاز سي-آرم جراحي متنقل عالي الدقة مزود بكاشف مسطح ودوران محوري سلس لتوفير رؤية إشعاعية دقيقة داخل العمليات.",
    mainTask: "Intraoperative fluoroscopy for orthopedics, spine surgery, pain therapy, and vascular procedures.",
    mainTaskAr: "التصوير الإشعاعي المباشر أثناء العمليات لجراحات العظام، العمود الفقري، وعلاج الألم.",
    supplier: "Angel (China)",
    country: "China",
    specs: [
      { label: "Detector Type", value: "CMOS / Amorphous Silicon Flat Panel Detector", labelAr: "نوع الكاشف", valueAr: "كاشف رقمي مسطح CMOS / a-Si عالي الحساسية" },
      { label: "Orbital Rotation", value: "135° to 165° Extended Orbital Arc Travel", labelAr: "حركة القوس", valueAr: "دوران قوسي واسع من 135° إلى 165° لسهولة التوجيه" },
      { label: "High-Frequency Generator", value: "5 kW to 15 kW Monoblock Generator", labelAr: "مولد الأشعة", valueAr: "مولد مدمج 5 إلى 15 كيلوواط عالي التردد" },
      { label: "Display Cart", value: "Dual 19 in / 27 in Medical Grade Anti-Glare Monitors", labelAr: "شاشات العرض", valueAr: "شاشتان طبيتان عالية الدقة مقاومة للانعكاس" },
      { label: "Pulsed Fluoroscopy", value: "1 to 30 pulses/sec Low-Dose Modes", labelAr: "الفلوروسكوبي النبضي", valueAr: "نبضات منخفضة من 1 إلى 30 نبضة/ثانية لحماية الجراح والمريض" },
      { label: "Cooling System", value: "Active Thermal Circulation for Long Surgical Cases", labelAr: "نظام التبريد", valueAr: "تبريد حراري نشط للعمليات الجراحية الطويلة" },
    ],
    features: [
      "Laser aiming lights on both tube and detector for radiation-free positioning",
      "Smart automatic brightness and contrast optimization (Auto-Exposure Control)",
      "Digital subtraction angiography (DSA) and roadmapping capabilities for vascular work",
      "Compact chassis with effortless steering and electromagnetic parking brakes",
    ],
    featuresAr: [
      "مؤشرات ليزر على الأنبوبة والكاشف لضبط زاوية التصوير دون إشعاع",
      "تحسين آلي ذكي لدرجة السطوع والتباين (AEC) حسب كثافة عظام المريض",
      "إمكانية تصوير الأوعية بالطرح الرقمي (DSA) للعمليات الوعائية التداخلية",
      "شاسيه مدمج سهل التوجيه والحركة مع فرامل كهرومغناطيسية لتثبيت فوري",
    ],
    clinicalApplications: [
      "Orthopedics: Fracture fixation, intramedullary nailing, joint arthroplasty",
      "Spine Surgery: Pedicle screw placement, kyphoplasty, vertebroplasty",
      "Pain Management: Nerve blocks, epidural injections, facet joint denervation",
      "Urology & Vascular: Percutaneous nephrolithotomy (PCNL), balloon angioplasty",
    ],
    clinicalApplicationsAr: [
      "جراحة العظام: تثبيت الكسور المعقدة، المسامير النخاعية، وتغيير المفاصل",
      "جراحة العمود الفقري: تثبيت المسامير الحرقفية وعلاج كسور الفقرات بالحقن الاسمنتي",
      "علاج الألم: حقن الأعصاب الموضعي، حقن الإبيديورال، والتردد الحراري",
      "المسالك والأوعية: تفتيت حصوات الكلى PCNL وقساطر الأوعية الطرفية الطارئة",
    ],
    image: `${BASE}images/products/angel-surgical-c-arm.jpg`,
    gallery: [
      {
        src: `${BASE}images/products/angel-surgical-c-arm.jpg`,
        alt: "Angel Mobile Flat-Panel Surgical C-Arm & Dual-Monitor Workstation",
        altAr: "جهاز الأشعة الجراحي المتنقل C-Arm — الصين Angel",
        agency: "China — Angel",
        agencyAr: "الصين — Angel",
        countryFlag: "🇨🇳",
      },
      {
        src: `${BASE}images/products/surgical-c-arm.jpeg`,
        alt: "Mobile Surgical C-Arm Fluoroscopy System",
        altAr: "جهاز الأشعة الجراحي المتنقل C-Arm لغرف العمليات",
      },
    ],
    featured: true,
  },

  // ── 7. ULTRASOUND (الموجات فوق الصوتية - السونار) ──────────────────────
  {
    id: "ultrasound-systems",
    category: "radiology",
    categoryLabel: "Ultrasound",
    modality: "ultrasound",
    modalityLabel: "Ultrasound",
    modalityLabelAr: "الموجات فوق الصوتية (السونار)",
    name: "Diagnostic Ultrasound Systems (Sonography & Doppler)",
    nameAr: "أنظمة أشعة الموجات فوق الصوتية (السونار والدوبلر)",
    tagline: "Safe, Fast, Non-Invasive Real-Time Soft Tissue & Doppler Imaging",
    taglineAr: "تقنية آمنة وسريعة وغير جراحية للتصوير الفوري للأنسجة الرخوة وتدفق الدم",
    overview: "Ultrasound (sonography) is essential in medical diagnostics because it is a safe, fast, and non-invasive technique that relies on high-frequency sound waves instead of X-rays, visualizing soft tissues and organ motion in real time. It delivers radiation-free safety for pregnancy monitoring and pediatrics, live guidance for biopsies and fluid aspiration, clear soft-tissue detail, Doppler blood-flow evaluation, and faster, more accessible, lower-cost exams—with many scans taking around 30 minutes.",
    overviewAr: "أشعة الموجات فوق الصوتية (السونار) مهمة جدًا في التشخيص الطبي لأنها تقنية آمنة وسريعة وغير جراحية تعتمد على موجات صوتية عالية التردد بدل الأشعة السينية، وتُظهر الأنسجة الرخوة وحركة الأعضاء في الوقت الفعلي. تتميز بأمان عالٍ بلا إشعاع لمتابعة الحمل والأطفال، وتصوير فوري وحركي لتقييم صمامات القلب وتوجيه الإبر، ووضوح الأنسجة الرخوة، وتقييم تدفق الدم (الدوبلر)، وتوافر وسرعة وتكلفة أقل حيث تستغرق كثير من فحوصاتها نحو 30 دقيقة.",
    description: "High-frequency ultrasound systems for safe, radiation-free real-time soft tissue visualization, organ motion evaluation, and Doppler blood-flow assessment.",
    descriptionAr: "أنظمة موجات فوق صوتية عالية التردد لتصوير آمن بدون إشعاع للأنسجة الرخوة وحركة الأعضاء وتدفق الدم (الدوبلر) في الوقت الفعلي.",
    mainTask: "Real-time non-invasive soft tissue, obstetric, pediatric, cardiac, and Doppler vascular diagnostics.",
    mainTaskAr: "التشخيص الفوري غير الجراحي للأنسجة الرخوة، متابعة الحمل، الأطفال، القلب، وتدفق الدم بالأوعية (الدوبلر).",
    supplier: "Nour Medical",
    country: "Egypt",
    specs: [
      { label: "Imaging Principle", value: "High-Frequency Sound Waves (Radiation-Free)", labelAr: "مبدأ التصوير", valueAr: "موجات صوتية عالية التردد (بدون إشعاع مؤين)" },
      { label: "Imaging Mode", value: "Real-Time Dynamic Motion & Color Doppler", labelAr: "نمط التصوير", valueAr: "تصوير فوري وحركي في الوقت الفعلي مع الدوبلر" },
      { label: "Typical Exam Duration", value: "Approx. 30 Minutes for Many Exams", labelAr: "مدة الفحص المعتادة", valueAr: "نحو 30 دقيقة لكثير من الفحوصات" },
      { label: "Cost & Accessibility", value: "Faster, Accessible & Lower Cost vs. MRI / CT", labelAr: "التوافر والتكلفة", valueAr: "أسرع وأسهل إتاحة وأقل تكلفة من الرنين والمقطعية" },
    ],
    features: [
      "Radiation-Free Safety: Uses no ionizing radiation, making it a primary choice for pregnancy monitoring, fetal growth assessment, and pediatric imaging.",
      "Real-Time Dynamic Imaging: Displays internal body structures moment by moment, ideal for evaluating heart valves and motion and guiding needles during biopsies or fluid aspiration.",
      "Soft Tissue Clarity: Reveals details of organs and fluids that may not appear clearly on standard X-rays.",
      "Blood Flow Assessment (Doppler): Measures blood velocity and direction to help detect narrowing, blockages, or clots in arteries and veins (such as carotid arteries in the neck or limb vessels).",
      "Accessibility, Speed & Lower Cost: Typically faster, more widely available, and more cost-effective than MRI or CT, with many exams taking around 30 minutes.",
    ],
    featuresAr: [
      "أمان عالٍ بلا إشعاع: لا تستخدم إشعاعًا مؤينًا، ولذلك تُعد خيارًا أساسيًا لمتابعة الحمل وتقييم نمو الجنين، وكذلك للأطفال.",
      "تصوير فوري وحركي: تعرض ما يحدث داخل الجسم لحظة بلحظة، وهو ما يفيد في تقييم صمامات القلب والحركة وتوجيه الإبر أثناء سحب العينات (الخزعات) أو شفط السوائل.",
      "وضوح الأنسجة الرخوة: تكشف تفاصيل الأعضاء والسوائل التي قد لا تظهر بوضوح في الأشعة السينية العادية.",
      "تقييم تدفق الدم (الدوبلر): تقيس سرعة واتجاه الدم للمساعدة في اكتشاف التضيقات أو الانسدادات أو الجلطات في الشرايين والأوردة (مثل الشرايين السباتية في الرقبة أو أوعية الأطراف).",
      "توافر وسرعة وتكلفة أقل: عادةً ما تكون أسرع وأسهل في الإتاحة وأقل تكلفة مقارنة بالرنين المغناطيسي أو الأشعة المقطعية، وتستغرق كثير من فحوصاتها نحو 30 دقيقة.",
    ],
    clinicalApplications: [
      "Radiation-free safety: Pregnancy monitoring, fetal growth assessment, and pediatric imaging.",
      "Real-time dynamic imaging: Heart valve & motion evaluation, and needle guidance for biopsies or fluid aspiration.",
      "Soft tissue clarity: Detailed visualization of internal organs and fluids beyond standard X-rays.",
      "Doppler blood flow assessment: Measuring blood velocity and direction to detect stenosis, blockages, or clots in carotid and limb vessels.",
      "Fast, accessible diagnostics: Lower cost than MRI or CT, with many exams completed in around 30 minutes.",
    ],
    clinicalApplicationsAr: [
      "أمان عالٍ بلا إشعاع: لا تستخدم إشعاعًا مؤينًا، ولذلك تُعد خيارًا أساسيًا لمتابعة الحمل وتقييم نمو الجنين، وكذلك للأطفال.",
      "تصوير فوري وحركي: تقييم صمامات القلب والحركة وتوجيه الإبر أثناء سحب العينات (الخزعات) أو شفط السوائل.",
      "وضوح الأنسجة الرخوة: تكشف تفاصيل الأعضاء والسوائل التي قد لا تظهر بوضوح في الأشعة السينية العادية.",
      "تقييم تدفق الدم (الدوبلر): قياس سرعة واتجاه الدم لاكتشاف التضيقات أو الانسدادات أو الجلطات في الشرايين والأوردة (مثل الشرايين السباتية أو أوعية الأطراف).",
      "توافر وسرعة وتكلفة أقل: أسرع وأسهل في الإتاحة وأقل تكلفة مقارنة بالرنين المغناطيسي أو الأشعة المقطعية، وتستغرق كثير من فحوصاتها نحو 30 دقيقة.",
    ],
    image: `${BASE}images/products/ultrasound-system-01.png`,
    gallery: [
      {
        src: `${BASE}images/products/ultrasound-system-01.png`,
        alt: "Cart-based diagnostic ultrasound system with dual displays and color Doppler",
        altAr: "جهاز موجات فوق صوتية (سونار) بشاشتين وتصوير دوبلر ملون",
      },
      {
        src: `${BASE}images/products/ultrasound-system-02.jpg`,
        alt: "Clinician operating a diagnostic ultrasound system during examination",
        altAr: "طبيب يشغل جهاز الموجات فوق الصوتية أثناء الفحص",
      },
      {
        src: `${BASE}images/products/ultrasound-system-03.jpg`,
        alt: "Cart-based ultrasound system with multiple transducer probes",
        altAr: "جهاز سونار تشخيصي مزود بمجموعة مجسات (بروب) متعددة",
      },
      {
        src: `${BASE}images/products/ultrasound-system-04.jpg`,
        alt: "Ultrasound transducer probe held over the imaging control console",
        altAr: "مجس الموجات فوق الصوتية أعلى لوحة التحكم الخاصة بالجهاز",
      },
      {
        src: `${BASE}images/products/ultrasound-system-05.png`,
        alt: "Compact portable ultrasound console displaying a fetal scan",
        altAr: "جهاز سونار مدمج يعرض فحصًا للجنين",
      },
      {
        src: `${BASE}images/products/ultrasound-system-06.jpg`,
        alt: "Fetal ultrasound scan showing real-time pregnancy monitoring",
        altAr: "صورة سونار لمتابعة الحمل وتقييم نمو الجنين في الوقت الفعلي",
      },
      {
        src: `${BASE}images/products/ultrasound-system-07.jpg`,
        alt: "Real-time clinical ultrasound examination of a patient",
        altAr: "فحص سريري فوري باستخدام جهاز الموجات فوق الصوتية",
      },
      {
        src: `${BASE}images/products/ultrasound-system-08.jpg`,
        alt: "Diagnostic ultrasound examination room setup",
        altAr: "تجهيز غرفة فحص الموجات فوق الصوتية (السونار)",
      },
      {
        src: `${BASE}images/products/ultrasound-system-09.jpg`,
        alt: "Compact ultrasound workstation with external high-resolution monitor",
        altAr: "محطة عمل سونار مدمجة مع شاشة عرض عالية الدقة",
      },
      {
        src: `${BASE}images/products/ultrasound-system-10.jpg`,
        alt: "Ultrasound system console with probes, thermal printer, and Doppler display",
        altAr: "وحدة تحكم جهاز سونار مزودة بمجسات وطابعة حرارية وشاشة دوبلر",
      },
      {
        src: `${BASE}images/products/ultrasound-system-11.jpg`,
        alt: "Portable laptop-style ultrasound system showing color Doppler imaging",
        altAr: "جهاز سونار محمول يعرض تصوير تدفق الدم بالدوبلر الملون",
      },
    ],
    featured: true,
  },

  // ── 8. ECO (رسم القلب - ECO) ───────────────────────────────────────────
  {
    id: "eco-systems",
    category: "radiology",
    categoryLabel: "ECO",
    modality: "eco",
    modalityLabel: "ECO",
    modalityLabelAr: "رسم القلب (ECO)",
    name: "Electrocardiography Systems (ECO)",
    nameAr: "جهاز الرسم التخطيطي للقلب (ECO)",
    tagline: "Fast, Painless, Radiation-Free Cardiac Electrical Activity Assessment",
    taglineAr: "تقييم سريع وآمن للنشاط الكهربائي للقلب بدون ألم أو إشعاع",
    overview: "The electrocardiography (ECO) system is one of the fastest and most important initial diagnostic tests for evaluating the heart's electrical activity, capturing the signals that regulate the heartbeat within just a few minutes without pain or radiation. It helps detect arrhythmias, diagnose heart attacks and ischemia, assess chest pain and related symptoms, and identify indirect signs of structural or inflammatory heart conditions.",
    overviewAr: "يُعد جهاز الرسم التخطيطي للقلب (ECO) من أسرع وأهم الفحوصات الأولية لتقييم النشاط الكهربائي للقلب، لأنه يلتقط الإشارات التي تنظم النبض خلال دقائق معدودة دون ألم أو إشعاع. يساعد في كشف اضطرابات النظم القلبي، وتشخيص الجلطات ونقص التروية، وتقييم ألم الصدر والأعراض المرافقة، ورصد العلامات غير المباشرة للبنية والالتهابات.",
    description: "Fast, painless, radiation-free electrocardiography (ECO) systems capturing cardiac electrical signals in minutes.",
    descriptionAr: "أجهزة الرسم التخطيطي للقلب (ECO) لالتقاط الإشارات الكهربائية للقلب خلال دقائق معدودة دون ألم أو إشعاع.",
    mainTask: "Rapid initial assessment of cardiac rhythm, ischemia, chest pain symptoms, and electrical abnormalities.",
    mainTaskAr: "الفحص الأولي السريع لنظم القلب، الجلطات ونقص التروية، ألم الصدر، والاضطرابات الكهربائية.",
    supplier: "Nour Medical",
    country: "Egypt",
    specs: [
      { label: "Diagnostic Target", value: "Cardiac Electrical Activity & Rhythm", labelAr: "هدف الفحص", valueAr: "النشاط الكهربائي ونظم القلب" },
      { label: "Exam Duration", value: "A Few Minutes (Fast Initial Test)", labelAr: "مدة الفحص", valueAr: "دقائق معدودة (فحص أولي سريع)" },
      { label: "Safety & Comfort", value: "Painless & Radiation-Free", labelAr: "الأمان والراحة", valueAr: "بدون ألم أو إشعاع" },
      { label: "Primary Output", value: "Multi-Lead Waveform & Rhythm Tracing", labelAr: "المخرجات الأساسية", valueAr: "تخطيط موجي متعدد القنوات لنشاط القلب" },
    ],
    features: [
      "Detecting Cardiac Arrhythmias: Identifies fast, slow, or irregular heartbeats (such as atrial fibrillation or ventricular tachycardia).",
      "Diagnosing Heart Attacks & Ischemia: Helps detect current or prior myocardial infarction and reveals indicators of coronary artery narrowing or blockage.",
      "Evaluating Chest Pain & Associated Symptoms: Links symptoms—such as palpitations, dizziness, fainting, or shortness of breath—to immediate electrical abnormalities.",
      "Identifying Indirect Structural & Inflammatory Signs: May indicate enlargement of heart chambers, cardiomyopathy, or pericarditis and myocarditis.",
    ],
    featuresAr: [
      "كشف اضطرابات النظم القلبي: يحدد سرعة النبض أو بطأه وعدم انتظامه (مثل الرجفان الأذيني أو التسارع البطيني).",
      "تشخيص الجلطات ونقص التروية: يساعد في رصد النوبة القلبية الحالية أو السابقة، ويكشف مؤشرات قد تدل على ضيق أو انسداد الشرايين التاجية.",
      "تقييم ألم الصدر والأعراض المرافقة: يربط الأعراض—مثل الخفقان، الدوخة، الإغماء، أو ضيق التنفس—بوجود خلل كهربائي فوري.",
      "رصد علامات غير مباشرة للبنية والالتهابات: قد يلمّح إلى تضخم غرف القلب، أو اعتلال العضلة، أو التهاب التامور وعضلة القلب.",
    ],
    clinicalApplications: [
      "Arrhythmia detection: Atrial fibrillation, ventricular tachycardia, bradycardia, and irregular rhythms.",
      "Ischemia & myocardial infarction: Current or previous heart attack detection and coronary artery narrowing indicators.",
      "Chest pain & symptom triage: Palpitations, dizziness, fainting (syncope), and shortness of breath.",
      "Structural & inflammatory screening: Indirect signs of chamber enlargement, cardiomyopathy, pericarditis, and myocarditis.",
    ],
    clinicalApplicationsAr: [
      "كشف اضطرابات النظم القلبي: سرعة النبض أو بطأه وعدم انتظامه مثل الرجفان الأذيني أو التسارع البطيني.",
      "تشخيص الجلطات ونقص التروية: رصد النوبة القلبية الحالية أو السابقة ومؤشرات ضيق أو انسداد الشرايين التاجية.",
      "تقييم ألم الصدر والأعراض المرافقة: الخفقان، الدوخة، الإغماء، أو ضيق التنفس.",
      "رصد علامات غير مباشرة للبنية والالتهابات: تضخم غرف القلب، اعتلال العضلة، أو التهاب التامور وعضلة القلب.",
    ],
    image: `${BASE}images/products/eco-system-01.jpg`,
    gallery: [
      {
        src: `${BASE}images/products/eco-system-01.jpg`,
        alt: "Cart-mounted digital ECO electrocardiography system with waveform display",
        altAr: "جهاز رسم قلب رقمي (ECO) مثبت على عربة متنقلة مع شاشة عرض الموجات",
      },
      {
        src: `${BASE}images/products/eco-system-02.jpg`,
        alt: "Cardiac waveform and rhythm monitoring display in a clinical setting",
        altAr: "شاشة مراقبة موجات ونظم القلب داخل بيئة سريرية",
      },
      {
        src: `${BASE}images/products/eco-system-03.jpg`,
        alt: "Cart-based cardiac imaging and diagnostic console with transducers",
        altAr: "منصة تشخيص وتصوير قلبي متنقلة مزودة بمجسات متعددة",
      },
      {
        src: `${BASE}images/products/eco-system-04.jpg`,
        alt: "12-lead cardiac rhythm printout tracing",
        altAr: "مخطط مطبوع لنشاط القلب الكهربائي عبر القنوات المتعددة",
      },
      {
        src: `${BASE}images/products/eco-system-05.jpg`,
        alt: "Diagram illustrating cardiac electrical signal capture and ECO monitoring",
        altAr: "رسم توضيحي لطريقة التقاط الإشارات الكهربائية للقلب وتخطيطها",
      },
      {
        src: `${BASE}images/products/eco-system-06.jpg`,
        alt: "Illustration of stress cardiac monitoring on a treadmill",
        altAr: "رسم توضيحي لفحص رسم القلب بالمجهود",
      },
      {
        src: `${BASE}images/products/eco-system-07.jpg`,
        alt: "Clinician preparing chest electrodes during a resting ECO exam",
        altAr: "طبيب يضع أقطاب فحص رسم القلب على صدر المريض",
      },
      {
        src: `${BASE}images/products/eco-system-08.jpg`,
        alt: "Portable ECO recorder connected to patient chest leads",
        altAr: "جهاز رسم قلب محمول متصل بأقطاب الفحص الصدرية",
      },
      {
        src: `${BASE}images/products/eco-system-09.jpg`,
        alt: "Patient undergoing a clinical cardiac examination",
        altAr: "فحص قلبي سريري للمريض باستخدام المجس وجهاز التشخيص",
      },
    ],
    featured: true,
  },
];
