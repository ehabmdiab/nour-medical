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
    title: "Prof. Dr. Ashraf Zaytoun — Diagnostic Radiology Forum",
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
    specs: "Consultant of Diagnostic & Interventional Radiology",
  },
  {
    id: "doc-mohamed-fawzy",
    title: "Professor of Orthopedic and Spine Surgery",
    titleAr: "أستاذ جراحة العظام والعمود الفقري",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/doctors/dr-mohamed-fawzy.jpg`,
    aspectRatio: "16/9",
    size: "lg",
    depthLayer: 2,
    supplier: "NOUR MEDICAL",
    specs: "Professor of Orthopedic and Spine Surgery",
    specsAr: "أستاذ جراحة العظام والعمود الفقري",
  },
  {
    id: "doc-ghalia-elmohani",
    title: "Prof. Dr. Ghaliah Almohani — Professor of Cardiac Electrophysiology",
    titleAr: "أ.د. غالية المحاني — أستاذة الفسيولوجيا الكهربائية للقلب",
    specsAr: "أستاذة الفسيولوجيا الكهربائية للقلب",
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
    specs: "Professor of Cardiac Electrophysiology",
  },
  {
    id: "sem-keynote-2025",
    title: "Professor of Orthopedic and Spine Surgery",
    titleAr: "أستاذ جراحة العظام والعمود الفقري",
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
    specs: "Professor of Orthopedic and Spine Surgery",
    specsAr: "أستاذ جراحة العظام والعمود الفقري",
  },
  {
    id: "sem-symposium-delegates",
    title: "Mr. Polaris — Supplier of Angell Company",
    titleAr: "السيد بولاريس — مورد شركة Angell",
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
    title: "Mr. Polaris — Supplier of Angell Company",
    titleAr: "السيد بولاريس — مورد شركة Angell",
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
    title: "Professor of Orthopedic and Spine Surgery",
    titleAr: "أستاذ جراحة العظام والعمود الفقري",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/doctors/doctor-session-dsc00471.jpg`,
    aspectRatio: "16/9",
    size: "md",
    depthLayer: 2,
    supplier: "NOUR MEDICAL",
    specs: "Professor of Orthopedic and Spine Surgery",
    specsAr: "أستاذ جراحة العظام والعمود الفقري",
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
    title: "Nour Medical Scientific Conference & Product Exhibition",
    category: "doctors",
    categoryLabel: "VIP Doctors & Seminars",
    year: "July 2025",
    location: "Al Masa Hotel, Cairo",
    locationAr: "فندق الماسة، القاهرة",
    imageUrl: `${BASE}images/seminar/seminar-dsc00737.jpg`,
    aspectRatio: "16/9",
    size: "md",
    depthLayer: 1,
    supplier: "Suzhou Lonwin Medical Systems Co.",
    specs: "Live Hands-On Diagnostic Imaging Demonstration",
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
    title: "Prof. Eng. El Sayed Awad — Chairman & CEO",
    category: "team",
    categoryLabel: "Nour Medical Team",
    year: "July 2025",
    location: "Cairo",
    imageUrl: `${BASE}images/team/eng-sayed-awad.jpg`,
    aspectRatio: "2/3",
    size: "xl",
    depthLayer: 3,
    supplier: "NOUR MEDICAL",
    specs: "Executive Leadership & Turnkey Medical Infrastructure",
  },
  {
    id: "team-general-manager",
    title: "Eng. Ahmed Hafez — General Manager",
    titleAr: "م. أحمد حافظ — المدير العام",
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
