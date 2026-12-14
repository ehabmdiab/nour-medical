export type GalleryCategoryType =
  | 'all'
  | 'team'
  | 'exhibitions';

export interface GalleryImageDetail {
  src: string;
  caption?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  titleAr?: string;
  category: GalleryCategoryType;
  categoryLabel: string;
  location: string;
  locationAr?: string;
  description: string;
  descriptionAr?: string;
  image: string;
  images: string[];
  imageDetails?: GalleryImageDetail[];
  videoUrl?: string;
  date: string;
  dateAr?: string;
  specs: string;
  specsAr?: string;
}

const BASE = import.meta.env.BASE_URL || '/';

export const GALLERY_CATEGORIES: { id: GalleryCategoryType; label: string; labelAr: string }[] = [
  { id: 'all', label: 'All Media', labelAr: 'كافة الصور' },
  { id: 'team', label: 'Team & Staff', labelAr: 'فريق العمل والمهندسون' },
  { id: 'exhibitions', label: 'Exhibitions & Conferences', labelAr: 'المعارض والمؤتمرات' },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-team-31",
    title: "Prof. Eng. El Sayed Awad — Chairman & CEO",
    titleAr: "م. السيد عوض — رئيس مجلس الإدارة والرئيس التنفيذي",
    locationAr: "المقر الرئيسي لنور للهندسة الطبية، المعادي، القاهرة",
    descriptionAr: "قيادة استراتيجية تشرف على توريد المعدات، وتوسيع شبكة الصيانة الميدانية في مصر، وشراكات كبرى المصنعين الدوليين.",
    specsAr: "القيادة التنفيذية ورؤية التوسع",
    category: "team",
    categoryLabel: "Team & Staff",
    location: "Cairo, Egypt",
    description: "Prof. Eng. El Sayed Awad — Chairman & CEO — Professional biomedical service engineers, technicians, and executive leadership driving operational excellence across Egypt.",
    image: `${BASE}images/team/eng-sayed-awad.jpg`,
    images: [
      `${BASE}images/team/eng-sayed-awad.jpg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/team/eng-sayed-awad.jpg`,
        caption: "Prof. Eng. El Sayed Awad — Chairman & CEO",
      },
    ],
    date: "July 2025",
    specs: "Biomedical Engineering & Field Response Service",
  },
  {
    id: "gal-team-32",
    title: "Eng. Ahmed Hafez — General Manager",
    titleAr: "م. أحمد حافظ — المدير العام",
    locationAr: "المقر الرئيسي لنور للهندسة الطبية، المعادي، القاهرة",
    descriptionAr: "إدارة العمليات التشغيلية للتكنولوجيا الطبية، والتنفيذ الهندسي الميداني، والشراكات الاستراتيجية عبر المستشفيات المصرية.",
    specsAr: "الإدارة التنفيذية والعمليات الهندسية",
    category: "team",
    categoryLabel: "Team & Staff",
    location: "Cairo, Egypt",
    description: "Eng. Ahmed Hafez — General Manager — Overseeing nationwide technical operations, biomedical engineering execution, and strategic partnerships across Egypt.",
    image: `${BASE}images/team/eng-ahmed-hafez.jpg`,
    images: [
      `${BASE}images/team/eng-ahmed-hafez.jpg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/team/eng-ahmed-hafez.jpg`,
        caption: "Eng. Ahmed Hafez — General Manager",
      },
    ],
    date: "July 2025",
    specs: "Executive Operations & Biomedical Engineering Management",
  },
  {
    id: "gal-team-33",
    title: "Nour Medical Engineering & Technical Team",
    titleAr: "فريق المهندسين والفنيين بشركة نور للهندسة الطبية",
    locationAr: "مركز العمليات الفنية، المعادي، القاهرة",
    descriptionAr: "نخبة المهندسين الطبيين الميدانيين المتخصصين في تركيب ومعايرة وصيانة أجهزة الرنين المغناطيسي، المقطعية، القسطرة، والأشعة الرقمية.",
    specsAr: "فريق هندسي متخصص في الصيانة الميدانية",
    category: "team",
    categoryLabel: "Team & Staff",
    location: "Cairo, Egypt",
    description: "Professional biomedical service engineers, technicians, and executive leadership driving operational excellence across Egypt.",
    image: `${BASE}images/team/team-dsc00659.jpg`,
    images: [
      `${BASE}images/team/team-dsc00659.jpg`,
      `${BASE}images/team/team-dsc00614.jpg`,
      `${BASE}images/team/team-dsc00616.jpg`,
      `${BASE}images/team/team-dsc00642.jpg`,
      `${BASE}images/team/team-dsc00708.jpg`,
      `${BASE}images/team/team-dsc00712.jpg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/team/team-dsc00659.jpg`,
        caption: "Nour Medical Engineering & Technical Team (DSC00659)",
      },
      {
        src: `${BASE}images/team/team-dsc00614.jpg`,
        caption: "Nour Medical Engineering & Technical Team (DSC00614)",
      },
      {
        src: `${BASE}images/team/team-dsc00616.jpg`,
        caption: "Nour Medical Engineering & Technical Team (DSC00616)",
      },
      {
        src: `${BASE}images/team/team-dsc00642.jpg`,
        caption: "Nour Medical Engineering & Technical Team (DSC00642)",
      },
      {
        src: `${BASE}images/team/team-dsc00708.jpg`,
        caption: "Nour Medical Engineering & Technical Team (DSC00708)",
      },
      {
        src: `${BASE}images/team/team-dsc00712.jpg`,
        caption: "Nour Medical Engineering & Technical Team (DSC00712)",
      },
    ],
    date: "July 2025",
    specs: "Biomedical Engineering & Field Response Service",
  },
  {
    id: "gal-team-45",
    title: "Nour Medical Team Gathering & Field Assembly — Ramadan 2025",
    titleAr: "ملتقى فريق عمل نور للهندسة الطبية والاجتماع الميداني — رمضان ٢٠٢٥",
    locationAr: "القاهرة، مصر",
    descriptionAr: "لقاء دوري يجمع الطواقم الهندسية والميدانية والإدارية لمراجعة الجودة ومؤشرات سرعة الاستجابة الميدانية.",
    specsAr: "التنسيق الميداني ومعايير الجودة",
    category: "team",
    categoryLabel: "Team & Staff",
    location: "Cairo, Egypt",
    description: "Nour Medical Team Gathering & Field Assembly #1 — Professional biomedical service engineers, technicians, and executive leadership driving operational excellence across Egypt.",
    image: `${BASE}images/team/team-gathering-1.jpeg`,
    images: [
      `${BASE}images/team/team-gathering-1.jpeg`,
      `${BASE}images/team/team-gathering-2.jpeg`,
      `${BASE}images/team/team-gathering-3.jpeg`,
      `${BASE}images/team/team-gathering-4.jpeg`,
      `${BASE}images/team/team-gathering-5.jpeg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/team/team-gathering-1.jpeg`,
        caption: "Nour Medical Team Gathering & Field Assembly #1",
      },
      {
        src: `${BASE}images/team/team-gathering-2.jpeg`,
        caption: "Nour Medical Team Gathering & Field Assembly #2",
      },
      {
        src: `${BASE}images/team/team-gathering-3.jpeg`,
        caption: "Nour Medical Team Gathering & Field Assembly #3",
      },
      {
        src: `${BASE}images/team/team-gathering-4.jpeg`,
        caption: "Nour Medical Team Gathering & Field Assembly #4",
      },
      {
        src: `${BASE}images/team/team-gathering-5.jpeg`,
        caption: "Nour Medical Team Gathering & Field Assembly #5",
      },
    ],
    date: "July 2025",
    specs: "Biomedical Engineering & Field Response Service",
  },
  {
    id: "gal-doctors-50",
    title: "Prof. Dr. Mohamed Fawzy",
    titleAr: "أ.د. محمد فوزي",
    locationAr: "الندوة السنوية لنور للهندسة الطبية، القاهرة",
    descriptionAr: "استشاري ورئيس قسم الأشعة التشخيصية خلال مشاركته العلمية في ندوة التكنولوجيا الطبية المتقدمة.",
    specsAr: "المؤتمر العلمي السنوي للأشعة التشخيصية",
    category: "exhibitions",
    categoryLabel: "Exhibitions & Conferences",
    location: "Cairo, Egypt",
    description: "Prof. Dr. Mohamed Fawzy — Clinical consultations, scientific symposia, and diagnostic case discussions with top radiologists across Egypt.",
    image: `${BASE}images/doctors/dr-mohamed-fawzy.jpg`,
    images: [
      `${BASE}images/doctors/dr-mohamed-fawzy.jpg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/doctors/dr-mohamed-fawzy.jpg`,
        caption: "Prof. Dr. Mohamed Fawzy",
      },
    ],
    date: "July 2025",
    specs: "Academic Medical Consultation & Clinical Governance",
  },
  {
    id: "gal-doctors-51",
    title: "Prof. Dr. Ashraf Zaytoun",
    titleAr: "أ.د. أشرف زيتون",
    locationAr: "الندوة السنوية لنور للهندسة الطبية، القاهرة",
    descriptionAr: "أستاذ واستشاري الأشعة التداخلية والتشخيصية يلقي محاضرة حول أحدث تقنيات التصوير بالرنين المغناطيسي والمقطعية.",
    specsAr: "محاضرة علمية حول أحدث تقنيات التصوير الطبي",
    category: "exhibitions",
    categoryLabel: "Exhibitions & Conferences",
    location: "Cairo, Egypt",
    description: "Prof. Dr. Ashraf Zaytoun — Senior Clinical Radiology Consultant and Interventional Radiology Specialist. Clinical consultations, scientific symposia, and diagnostic case discussions with top radiologists across Egypt.",
    image: `${BASE}images/doctors/dr-ashraf-zaytoun.jpg`,
    images: [
      `${BASE}images/doctors/dr-ashraf-zaytoun.jpg`,
      `${BASE}images/doctors/dr-clinical-consultant-2.jpg`,
      `${BASE}images/doctors/dr-clinical-consultant-3.jpg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/doctors/dr-ashraf-zaytoun.jpg`,
        caption: "Prof. Dr. Ashraf Zaytoun",
      },
      {
        src: `${BASE}images/doctors/dr-clinical-consultant-2.jpg`,
        caption: "Prof. Dr. Ashraf Zaytoun — Senior Clinical Radiology Consultant",
      },
      {
        src: `${BASE}images/doctors/dr-clinical-consultant-3.jpg`,
        caption: "Prof. Dr. Ashraf Zaytoun — Interventional Radiology Specialist",
      },
    ],
    date: "July 2025",
    specs: "Academic Medical Consultation & Clinical Governance",
  },
  {
    id: "gal-doctors-52",
    title: "Dr. Ghalia Elmohani",
    titleAr: "د. غالية الموهني",
    locationAr: "المؤتمر السنوي للأشعة، القاهرة",
    descriptionAr: "استشارية الأشعة التشخيصية متحدثة حول تطبيقات الذكاء الاصطناعي وجودة الصورة في التصوير الطبي المتقدم.",
    specsAr: "جلسة علمية حول تطبيقات الذكاء الاصطناعي في الأشعة",
    category: "exhibitions",
    categoryLabel: "Exhibitions & Conferences",
    location: "Cairo, Egypt",
    description: "Dr. Ghalia Elmohani — Clinical consultations, scientific symposia, and diagnostic case discussions with top radiologists across Egypt.",
    image: `${BASE}images/doctors/dr-ghalia-elmohani.jpg`,
    images: [
      `${BASE}images/doctors/dr-ghalia-elmohani.jpg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/doctors/dr-ghalia-elmohani.jpg`,
        caption: "Dr. Ghalia Elmohani",
      },
    ],
    date: "July 2025",
    specs: "Academic Medical Consultation & Clinical Governance",
  },
  {
    id: "gal-doctors-55",
    title: "Nour Medical Company Scientific Seminar — 10 July 2025",
    titleAr: "الندوة العلمية لشركة / نور للهندسة الطبية — ١٠ يوليو ٢٠٢٥",
    locationAr: "فندق إنتركونتيننتال سيتي ستارز، القاهرة",
    descriptionAr: "ندوة علمية رفيعة المستوى تجمع نخبة استشاريي وأساتذة الأشعة من مختلف الجامعات والمستشفيات المصرية.",
    specsAr: "ملتقى علمي لكبار استشاريي الأشعة",
    category: "exhibitions",
    categoryLabel: "Exhibitions & Conferences",
    location: "Cairo, Egypt",
    description: "Clinical consultations, scientific symposia, and diagnostic case discussions with top radiologists across Egypt.",
    image: `${BASE}images/doctors/symposium-dsc00652.jpg`,
    images: [
      `${BASE}images/doctors/symposium-dsc00652.jpg`,
      `${BASE}images/seminar/seminar-dsc00346.jpg`,
      `${BASE}images/gallery/suppliers/supplier-delegation-at-seminar.jpg`,
      `${BASE}images/seminar/seminar-dsc00370.jpg`,
      `${BASE}images/doctors/symposium-session-04.jpg`,
      `${BASE}images/doctors/symposium-session-05.jpg`,
      `${BASE}images/doctors/symposium-session-06.jpg`,
      `${BASE}images/doctors/symposium-session-07.jpg`,
      `${BASE}images/seminar/seminar-dsc00435.jpg`,
      `${BASE}images/doctors/symposium-session-09.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00470.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00485.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00505.jpg`,
      `${BASE}images/doctors/symposium-session-13.jpg`,
      `${BASE}images/doctors/symposium-session-14.jpg`,
      `${BASE}images/doctors/symposium-session-15.jpg`,
      `${BASE}images/doctors/symposium-session-16.jpg`,
      `${BASE}images/doctors/symposium-session-17.jpg`,
      `${BASE}images/doctors/symposium-session-18.jpg`,
      `${BASE}images/seminar/seminar-dsc00636.jpg`,
      `${BASE}images/doctors/symposium-session-20.jpg`,
      `${BASE}images/gallery/lonwin/lonwin-dsc00736.jpg`,
      `${BASE}images/gallery/lonwin/lonwin-dsc00739.jpg`,
      `${BASE}images/gallery/angel/angel-dsc00762.jpg`,
      `${BASE}images/gallery/angel/angel-dsc00766.jpg`,
      `${BASE}images/gallery/angel/angel-dsc00784.jpg`,
      `${BASE}images/seminar/seminar-dsc00786.jpg`,
      `${BASE}images/seminar/seminar-dsc00791.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00443.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00447.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00471.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00472.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00476.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00487.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00501.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00513.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00515.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00524.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00527.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00532.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00586.jpg`,
      `${BASE}images/doctors/doctor-session-dsc00590.jpg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/doctors/symposium-dsc00652.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025",
      },
      {
        src: `${BASE}images/seminar/seminar-dsc00346.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Opening Keynote",
      },
      {
        src: `${BASE}images/gallery/suppliers/supplier-delegation-at-seminar.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — International Supplier Delegation",
      },
      {
        src: `${BASE}images/seminar/seminar-dsc00370.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Clinical Presentation",
      },
      {
        src: `${BASE}images/doctors/symposium-session-04.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Participating Specialists",
      },
      {
        src: `${BASE}images/doctors/symposium-session-05.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Hospital & Radiology Leaders",
      },
      {
        src: `${BASE}images/doctors/symposium-session-06.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Distinguished Medical Guests",
      },
      {
        src: `${BASE}images/doctors/symposium-session-07.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Diagnostic Case Review",
      },
      {
        src: `${BASE}images/seminar/seminar-dsc00435.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Imaging Modalities Lecture",
      },
      {
        src: `${BASE}images/doctors/symposium-session-09.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Scientific Hall",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00470.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00470)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00485.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00485)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00505.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00505)",
      },
      {
        src: `${BASE}images/doctors/symposium-session-13.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Spine MRI Case Discussion",
      },
      {
        src: `${BASE}images/doctors/symposium-session-14.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Scientific Q&A",
      },
      {
        src: `${BASE}images/doctors/symposium-session-15.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Interactive Panel Discussion",
      },
      {
        src: `${BASE}images/doctors/symposium-session-16.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Floor Discussion with Physicians",
      },
      {
        src: `${BASE}images/doctors/symposium-session-17.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Executive & Academic Dialogue",
      },
      {
        src: `${BASE}images/doctors/symposium-session-18.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Keynote Speakers & Organizers",
      },
      {
        src: `${BASE}images/seminar/seminar-dsc00636.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Leadership, Clients & Guests",
      },
      {
        src: `${BASE}images/doctors/symposium-session-20.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Scientific Program Introduction",
      },
      {
        src: `${BASE}images/gallery/lonwin/lonwin-dsc00736.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Lonwin Medical Vision & Mission",
      },
      {
        src: `${BASE}images/gallery/lonwin/lonwin-dsc00739.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Integrated Science Research Collaboration",
      },
      {
        src: `${BASE}images/gallery/angel/angel-dsc00762.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Supplier Technology Showcase",
      },
      {
        src: `${BASE}images/gallery/angel/angel-dsc00766.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Global Manufacturing Overview",
      },
      {
        src: `${BASE}images/gallery/angel/angel-dsc00784.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Low-Dose 3D Imaging Protocol Analysis",
      },
      {
        src: `${BASE}images/seminar/seminar-dsc00786.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — Partner Keynote Address",
      },
      {
        src: `${BASE}images/seminar/seminar-dsc00791.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 — CT Innovation Timeline",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00443.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00443)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00447.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00447)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00471.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00471)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00472.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00472)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00476.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00476)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00487.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00487)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00501.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00501)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00513.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00513)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00515.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00515)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00524.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00524)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00527.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00527)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00532.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00532)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00586.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00586)",
      },
      {
        src: `${BASE}images/doctors/doctor-session-dsc00590.jpg`,
        caption: "Nour Medical Company Scientific Seminar — 10 July 2025 (DSC00590)",
      },
    ],
    date: "July 2025",
    specs: "Academic Medical Consultation & Clinical Governance",
  },
  {
    id: "gal-seminar-guests",
    title: "Nour Medical Gathering — Team, Clients & Distinguished Guests",
    titleAr: "ملتقى نور للهندسة الطبية — فريق العمل والعملاء والأصدقاء",
    locationAr: "القاهرة، مصر",
    descriptionAr: "صورة تذكارية تجمع فريق عمل نور للهندسة الطبية مع نخبة من العملاء والأصدقاء وشركاء النجاح خلال الفعاليات العلمية السنوية.",
    specsAr: "ملتقى العملاء والشركاء والفعاليات",
    category: "exhibitions",
    categoryLabel: "Exhibitions & Conferences",
    location: "Cairo, Egypt",
    description: "Commemorative group photo bringing together Nour Medical leadership and staff alongside valued healthcare clients, partners, and friends during the annual scientific seminar.",
    image: `${BASE}images/seminar/seminar-dsc00636.jpg`,
    images: [
      `${BASE}images/seminar/seminar-dsc00636.jpg`,
    ],
    imageDetails: [
      {
        src: `${BASE}images/seminar/seminar-dsc00636.jpg`,
        caption: "Nour Medical Team, Clients & Guests — Annual Scientific Seminar",
      },
    ],
    date: "10 July 2025",
    specs: "Annual Seminar Guests & Healthcare Partners",
  }
];
