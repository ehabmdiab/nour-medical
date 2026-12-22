export type GalleryCategory =
  | "all"
  | "doctors"
  | "team";

export type AspectRatio = "16/9" | "4/3" | "3/4" | "1/1" | "2/3";
export type ItemSize = "sm" | "md" | "lg" | "xl";
export type DepthLayer = 1 | 2 | 3;

export interface FloatingGalleryItem {
  id: string;
  title: string;
  titleAr?: string;
  category: GalleryCategory;
  categoryLabel: string;
  categoryLabelAr?: string;
  year: string;
  location?: string;
  locationAr?: string;
  imageUrl: string;
  aspectRatio: AspectRatio;
  size: ItemSize;
  depthLayer: DepthLayer;
  supplier?: string;
  specs?: string;
  specsAr?: string;
}

export const GALLERY_CATEGORIES_FILTER: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All Showcase" },
  { id: "doctors", label: "VIP Doctors & Seminars" },
  { id: "team", label: "Nour Medical Team" },
];

const BASE = import.meta.env.BASE_URL || "/";

export const FLOATING_GALLERY_DATA: FloatingGalleryItem[] = [
  // ── VIP DOCTORS & SCIENTIFIC SEMINARS ─────────────────────────────────────
  {
    id: "doc-ashraf-zaytoun",
    title: "Prof. Dr. Ashraf Zayton — Dean of the Faculty of Health Sciences, New Mansoura University",
    titleAr: "أ.د. أشرف زيتون — عميد كلية العلوم الصحية بجامعة المنصورة الجديدة",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/doctors/dr-ashraf-zaytoun.jpg`,
    aspectRatio: "16/9",
    size: "lg",
    depthLayer: 2,
    supplier: "NOUR MEDICAL",
    specs: "Dean of the Faculty of Health Sciences at New Mansoura University and former Head of the Radiology Department at Menoufia Faculty of Medicine",
    specsAr: "عميد كلية العلوم الصحية بجامعة المنصورة الجديدة ورئيس قسم الأشعة السابق بكلية طب المنوفية",
  },
  {
    id: "doc-mohamed-khattab",
    title: "Prof. Dr. Mohamed Khattab — Professor of Orthopedic and Spine Surgery, Ain Shams University",
    titleAr: "أ.د. محمد خطاب — أستاذ جراحة العظام والعمود الفقري بجامعة عين شمس",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/doctors/dr-mohamed-khattab.jpg`,
    aspectRatio: "16/9",
    size: "lg",
    depthLayer: 2,
    supplier: "NOUR MEDICAL",
    specs: "Professor of Orthopedic and Spine Surgery Ain Shams University • Egyptian Spine Association Chairman • Community Development Chair, AOSpine MENA Region",
    specsAr: "أستاذ جراحة العظام والعمود الفقري بجامعة عين شمس • رئيس الجمعية المصرية للعمود الفقري • رئيس لجنة تنمية المجتمع، AOSpine MENA Region",
  },
  {
    id: "doc-ghalia-elmohani",
    title: "Prof. Dr. Ghaliah Almohani — Senior Consultant Cardiology / Interventional Electrophysiology",
    titleAr: "أ.د. غالية المحاني — استشاري أول أمراض القلب والفيسيولوجيا الكهربائية التداخلية للقلب",
    specsAr: "استشاري أول أمراض القلب والفيسيولوجيا الكهربائية التداخلية للقلب (MBBS, MD, EP Msc, PHD, CEPS, FHRS, FESC)",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/doctors/dr-ghalia-elmohani.jpg`,
    aspectRatio: "16/9",
    size: "md",
    depthLayer: 1,
    supplier: "NOUR MEDICAL",
    specs: "Senior Consultant Cardiology / Interventional Electrophysiology (MBBS, MD, EP Msc, PHD, CEPS, FHRS, FESC)",
  },
  {
    id: "sem-keynote-2025",
    title: "Prof. Dr. Mohamed Khattab — Professor of Orthopedic and Spine Surgery, Ain Shams University",
    titleAr: "أ.د. محمد خطاب — أستاذ جراحة العظام والعمود الفقري بجامعة عين شمس",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/seminar/seminar-dsc00476.jpg`,
    aspectRatio: "16/9",
    size: "xl",
    depthLayer: 3,
    supplier: "NOUR MEDICAL",
    specs: "Professor of Orthopedic and Spine Surgery Ain Shams University • Egyptian Spine Association Chairman • Community Development Chair, AOSpine MENA Region",
    specsAr: "أستاذ جراحة العظام والعمود الفقري بجامعة عين شمس • رئيس الجمعية المصرية للعمود الفقري • رئيس لجنة تنمية المجتمع، AOSpine MENA Region",
  },
  {
    id: "sem-symposium-delegates",
    title: "Mr. Polaris — Angell Regional Sales Director",
    titleAr: "السيد بولاريس — المدير الإقليمي للمبيعات بشركة Angell",
    category: "doctors",
    categoryLabel: "VIP Seminars",
    categoryLabelAr: "الندوات العلمية",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/gallery/angel/polaris-seminar-profile.jpg`,
    aspectRatio: "16/9",
    size: "lg",
    depthLayer: 2,
    supplier: "Angell",
    specs: "Annual Scientific Seminar — Angell Company Presentation",
    specsAr: "الندوة العلمية السنوية — عرض شركة Angell",
  },
  {
    id: "sem-polaris-presentation",
    title: "Mr. Polaris — Angell Regional Sales Director",
    titleAr: "السيد بولاريس — المدير الإقليمي للمبيعات بشركة Angell",
    category: "doctors",
    categoryLabel: "VIP Seminars",
    categoryLabelAr: "الندوات العلمية",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/gallery/angel/polaris-seminar-presentation.jpg`,
    aspectRatio: "16/9",
    size: "lg",
    depthLayer: 2,
    supplier: "Angell",
    specs: "Annual Scientific Seminar — Angell Company Presentation",
    specsAr: "الندوة العلمية السنوية — عرض شركة Angell",
  },
  {
    id: "sem-scientific-session",
    title: "Prof. Dr. Mohamed Khattab — Professor of Orthopedic and Spine Surgery, Ain Shams University",
    titleAr: "أ.د. محمد خطاب — أستاذ جراحة العظام والعمود الفقري بجامعة عين شمس",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/doctors/dr-mohamed-khattab-2.jpg`,
    aspectRatio: "16/9",
    size: "md",
    depthLayer: 2,
    supplier: "NOUR MEDICAL",
    specs: "Professor of Orthopedic and Spine Surgery Ain Shams University • Egyptian Spine Association Chairman • Community Development Chair, AOSpine MENA Region",
    specsAr: "أستاذ جراحة العظام والعمود الفقري بجامعة عين شمس • رئيس الجمعية المصرية للعمود الفقري • رئيس لجنة تنمية المجتمع، AOSpine MENA Region",
  },
  {
    id: "sem-auditorium",
    title: "Annual Scientific Seminar — Technical Discussion Panel",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/seminar/seminar-dsc00636.jpg`,
    aspectRatio: "16/9",
    size: "lg",
    depthLayer: 2,
    supplier: "NOUR MEDICAL",
    specs: "Seminar 10 July 2025 | Biomedical Engineers & Specialists",
  },
  {
    id: "sem-exhibition-show",
    title: "Ms. Joan Tia — Lonwin International Sales and Marketing Director",
    titleAr: "السيدة جوان تيا — مديرة المبيعات والتسويق الدولية بشركة Lonwin",
    category: "doctors",
    categoryLabel: "VIP Seminars",
    categoryLabelAr: "الندوات العلمية",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/gallery/lonwin/joan-tia-seminar.jpg`,
    aspectRatio: "16/9",
    size: "md",
    depthLayer: 1,
    supplier: "Lonwin",
    specs: "Annual Scientific Seminar — Lonwin Product Overview",
    specsAr: "الندوة العلمية السنوية — عرض منتجات شركة Lonwin",
  },
  {
    id: "team-seminar-group-photo",
    title: "Nour Medical Team — Annual Scientific Seminar",
    category: "team",
    categoryLabel: "Nour Medical Team",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/seminar/seminar-speaker-additional-22.jpg`,
    aspectRatio: "16/9",
    size: "lg",
    depthLayer: 2,
    supplier: "NOUR MEDICAL",
    specs: "Nour Medical Annual Scientific Seminar",
  },

  // ── NOUR MEDICAL TEAM & FIELD ENGINEERING ─────────────────────────────────
  {
    id: "team-chairman",
    title: "Eng. Sayed Awad — Nour Medical Chairman",
    titleAr: "م. سيد عوض — رئيس مجلس إدارة شركة نور للهندسة الطبية",
    category: "team",
    categoryLabel: "Nour Medical Team",
    year: "July 2025",
    location: "Cairo",
    locationAr: "القاهرة",
    imageUrl: `${BASE}images/team/eng-sayed-awad.jpg`,
    aspectRatio: "2/3",
    size: "xl",
    depthLayer: 3,
    supplier: "NOUR MEDICAL",
    specs: "Executive Leadership & Turnkey Medical Infrastructure",
  },
  {
    id: "team-general-manager",
    title: "Eng. Ahmed Hafez — Nour Medical General Manager",
    titleAr: "م. أحمد حافظ — المدير العام لشركة نور للهندسة الطبية",
    category: "team",
    categoryLabel: "Nour Medical Team",
    year: "July 2025",
    location: "Cairo",
    locationAr: "القاهرة",
    imageUrl: `${BASE}images/team/eng-ahmed-hafez.jpg`,
    aspectRatio: "3/4",
    size: "lg",
    depthLayer: 3,
    supplier: "NOUR MEDICAL",
    specs: "Executive Operations & Biomedical Engineering Management",
    specsAr: "الإدارة التنفيذية والعمليات الهندسية",
  },
];
