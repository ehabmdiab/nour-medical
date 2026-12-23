import { COMPANY_CONTACT, COMPANY_INFO } from './companyData';
import { PRODUCTS_DATA } from './productsData';
import { GALLERY_DATA } from './galleryData';
import type { Locale } from '../i18n/types';

export const SITE_URL = 'https://ehabmdiab.github.io/nour-medical';
export const OG_IMAGE_URL = `${SITE_URL}/og-cover.jpg`;
export const LOGO_IMAGE_URL = `${SITE_URL}/nour-medical-logo.png`;

export interface RouteSeoMeta {
  canonicalPath: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  keywords: Record<Locale, string>;
  breadcrumbLabel: Record<Locale, string>;
}

export const ROUTE_SEO_META: Record<string, RouteSeoMeta> = {
  '/': {
    canonicalPath: '/',
    title: {
      en: 'Nour Medical — Diagnostic Imaging & Radiology Solutions in Egypt',
      ar: 'نور للهندسة الطبية — حلول التصوير التشخيصي والأشعة في مصر',
    },
    description: {
      en: 'Nour Medical (est. 2015, Cairo) supplies and maintains MRI, CT, DR, X-Ray, Cath-Lab, C-Arm, Ultrasound, and ECO systems across Egypt with a 1,400 m² spare parts hub.',
      ar: 'شركة نور للهندسة الطبية (تأسست ٢٠١٥، القاهرة) لتوريد وصيانة أجهزة الرنين المغناطيسي، الأشعة المقطعية، DR، X-Ray، قسطرة القلب، السي آرم، السونار، ورسم القلب في مصر.',
    },
    keywords: {
      en: 'Nour Medical, medical imaging Egypt, MRI scanner Egypt, CT scanner Egypt, Digital Radiography DR, Cath-Lab, C-Arm, Ultrasound Doppler, ECO ECG, radiology maintenance Cairo',
      ar: 'نور للهندسة الطبية، أجهزة أشعة مصر، رنين مغناطيسي، أشعة مقطعية، سونار، دوبلر، رسم قلب، صيانة أجهزة الأشعة القاهرة',
    },
    breadcrumbLabel: {
      en: 'Home',
      ar: 'الرئيسية',
    },
  },
  '/about': {
    canonicalPath: '/about',
    title: {
      en: 'About Nour Medical — Leadership, Engineering Team & Cairo Hub',
      ar: 'عن نور للهندسة الطبية — القيادة والفريق الهندسي ومركز القاهرة',
    },
    description: {
      en: 'Founded in 2015 in Maadi, Cairo, Nour Medical leads diagnostic imaging supply and specialized radiology maintenance across Egypt with 50+ professionals.',
      ar: 'تأسست شركة نور للهندسة الطبية عام ٢٠١٥ في المعادي بالقاهرة، وتقود توريد أجهزة التصوير التشخيصي وصيانة الأشعة المتخصصة في جميع أنحاء مصر.',
    },
    keywords: {
      en: 'About Nour Medical, Eng. Sayed Awad, Eng. Ahmed Hafez, Prof. Gehan Awad, Cairo medical engineering company, Maadi healthcare technology',
      ar: 'عن نور للهندسة الطبية، م. سيد عوض، م. أحمد حافظ، د. جيهان عوض، شركة هندسة طبية المعادي القاهرة',
    },
    breadcrumbLabel: {
      en: 'About',
      ar: 'عن الشركة',
    },
  },
  '/products': {
    canonicalPath: '/products',
    title: {
      en: 'Products — MRI, CT, DR, X-Ray, Cath-Lab, C-Arm, Ultrasound & ECO',
      ar: 'المنتجات — رنين، مقطعية، DR، X-Ray، قسطرة قلب، سي آرم، سونار، ECO',
    },
    description: {
      en: 'Explore Nour Medical diagnostic imaging modalities: 1.5T/3.0T MRI, 64–256 Slice CT, Wireless DR, X-Ray, Cath-Lab, Mobile C-Arm, Ultrasound Doppler, and ECO systems.',
      ar: 'استكشف أجهزة التصوير الطبي من نور: الرنين المغناطيسي، الأشعة المقطعية، الأشعة الرقمية DR، الأشعة السينية، قسطرة القلب، السي آرم، السونار والدوبلر، ورسم القلب ECO.',
    },
    keywords: {
      en: 'MRI 1.5T 3.0T Egypt, 64 128 256 slice CT scanner, wireless DR detector, Cath-Lab angiography, mobile surgical C-Arm, diagnostic Ultrasound Doppler, ECO ECG machine',
      ar: 'جهاز رنين مغناطيسي، جهاز أشعة مقطعية، أشعة رقمية DR، قسطرة قلب، جهاز سي آرم، جهاز سونار ودوبلر، جهاز رسم قلب ECO',
    },
    breadcrumbLabel: {
      en: 'Products',
      ar: 'المنتجات',
    },
  },
  '/services': {
    canonicalPath: '/services',
    title: {
      en: 'Services — Radiology Maintenance, AMC Contracts & Spare Parts',
      ar: 'الخدمات الهندسية — صيانة الأشعة وعقود الصيانة وقطع الغيار',
    },
    description: {
      en: 'Preventive & corrective radiology maintenance, turnkey room planning, Annual Maintenance Contracts (AMC), and a 1,400 m² genuine spare parts warehouse in Cairo.',
      ar: 'صيانة وقائية وعلاجية لأجهزة الأشعة، تخطيط وتجهيز غرف الأشعة، عقود الصيانة السنوية AMC، ومستودع قطع غيار بمساحة ١٤٠٠ م² في القاهرة.',
    },
    keywords: {
      en: 'radiology maintenance Egypt, MRI repair Cairo, CT scanner service, AMC medical equipment contract, medical spare parts Cairo 1400 m2',
      ar: 'صيانة أجهزة الأشعة مصر، صيانة رنين مغناطيسي القاهرة، عقود صيانة سنوية AMC، قطع غيار أجهزة طبية القاهرة',
    },
    breadcrumbLabel: {
      en: 'Services',
      ar: 'الخدمات',
    },
  },
  '/clients': {
    canonicalPath: '/clients',
    title: {
      en: 'Our Clients — Hospitals & Diagnostic Centers Across Egypt',
      ar: 'عملاؤنا — المستشفيات ومراكز الأشعة في جميع أنحاء مصر',
    },
    description: {
      en: 'Trusted by leading public, university, and private hospitals and radiology centers across Egypt for equipment supply and reliable technical support.',
      ar: 'نحظى بثقة كبرى المستشفيات الحكومية والجامعية والخاصة ومراكز الأشعة في مختلف محافظات مصر في توريد الأجهزة والدعم الفني.',
    },
    keywords: {
      en: 'Nour Medical clients, Egypt hospitals radiology installations, diagnostic imaging centers Egypt',
      ar: 'عملاء نور للهندسة الطبية، مستشفيات مصر، مراكز أشعة مصر',
    },
    breadcrumbLabel: {
      en: 'Clients',
      ar: 'العملاء',
    },
  },
  '/suppliers': {
    canonicalPath: '/suppliers',
    title: {
      en: 'Our Suppliers — Lonwin, SinoVision, Radmedix, InnoCare & Angell',
      ar: 'موردونا — Lonwin، SinoVision، Radmedix، InnoCare و Angell',
    },
    description: {
      en: 'Authorized Egyptian partner for leading global radiology manufacturers in the USA, China, and Taiwan including Lonwin, SinoVision, Radmedix, InnoCare, and Angell.',
      ar: 'شريك معتمد في مصر لكبرى الشركات العالمية المصنعة لأجهزة الأشعة في الولايات المتحدة والصين وتايوان: Lonwin، SinoVision، Radmedix، InnoCare و Angell.',
    },
    keywords: {
      en: 'Lonwin MRI Egypt, SinoVision CT Egypt, Radmedix DR Egypt, InnoCare Taiwan detector, Angell C-Arm Egypt',
      ar: 'Lonwin مصر، SinoVision مصر، Radmedix مصر، InnoCare تايوان، Angell مصر',
    },
    breadcrumbLabel: {
      en: 'Suppliers',
      ar: 'الموردون',
    },
  },
  '/gallery': {
    canonicalPath: '/gallery',
    title: {
      en: 'Media Gallery — Photos, Videos, Seminars & Events | Nour Medical',
      ar: 'معرض الوسائط — الصور والفيديوهات والندوات | نور للهندسة الطبية',
    },
    description: {
      en: 'Browse photos and videos from Nour Medical scientific seminars, engineering team assemblies, Ramadan 2026 Iftar gathering, and partner conferences.',
      ar: 'تصفح الصور والفيديوهات من الندوات العلمية، اجتماعات الفريق الهندسي، حفل إفطار رمضان ٢٠٢٦، ومؤتمرات شركاء نور للهندسة الطبية.',
    },
    keywords: {
      en: 'Nour Medical gallery, Ramadan 2026 Iftar video, radiology scientific seminar Cairo, biomedical engineering team Egypt',
      ar: 'معرض وسائط نور للهندسة الطبية، فيديو إفطار رمضان ٢٠٢٦، الندوة العلمية القاهرة',
    },
    breadcrumbLabel: {
      en: 'Media Gallery',
      ar: 'معرض الوسائط',
    },
  },
  '/contact': {
    canonicalPath: '/contact',
    title: {
      en: 'Contact Nour Medical — Quotations & Technical Support in Cairo',
      ar: 'تواصل مع نور للهندسة الطبية — عروض الأسعار والدعم الفني بالقاهرة',
    },
    description: {
      en: 'Contact Nour Medical in Maadi, Cairo for diagnostic imaging quotations, turnkey radiology room consultations, AMC contracts, and emergency maintenance support.',
      ar: 'تواصل مع نور للهندسة الطبية بالمعادي في القاهرة لطلب عروض أسعار أجهزة الأشعة، الاستشارات الهندسية، عقود الصيانة، والدعم الفني.',
    },
    keywords: {
      en: 'contact Nour Medical, Cairo radiology quotation, Maadi medical equipment supplier phone, marketing@nourmedical.com',
      ar: 'تواصل مع نور للهندسة الطبية، عروض أسعار أجهزة أشعة، تليفون نور ميديكال المعادي',
    },
    breadcrumbLabel: {
      en: 'Contact',
      ar: 'تواصل معنا',
    },
  },
};

export function resolveRouteSeo(pathname: string): RouteSeoMeta {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/partners') {
    return ROUTE_SEO_META['/suppliers'];
  }
  if (normalized === '/maintenance') {
    return ROUTE_SEO_META['/services'];
  }
  return ROUTE_SEO_META[normalized] ?? ROUTE_SEO_META['/'];
}

export interface JsonLdNode {
  [key: string]: unknown;
}

export function buildAbsoluteUrl(canonicalPath: string, locale?: Locale): string {
  const cleanPath = canonicalPath === '/' ? '/' : canonicalPath;
  const base = `${SITE_URL}${cleanPath}`;
  return locale === 'ar' ? `${base}?lang=ar` : base;
}

export function buildPageJsonLd(pathname: string, locale: Locale): JsonLdNode {
  const meta = resolveRouteSeo(pathname);
  const pageUrl = buildAbsoluteUrl(meta.canonicalPath, locale);

  const organizationNode: JsonLdNode = {
    '@type': ['Organization', 'MedicalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY_INFO.name,
    alternateName: 'شركة نور للهندسة الطبية',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_IMAGE_URL,
    },
    image: OG_IMAGE_URL,
    foundingDate: String(COMPANY_INFO.established),
    description:
      locale === 'ar'
        ? ROUTE_SEO_META['/'].description.ar
        : ROUTE_SEO_META['/'].description.en,
    email: COMPANY_CONTACT.email,
    telephone: '+20-2-25267173',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 30 Misr Helwan Agricultural St., Maadi',
      addressLocality: 'Cairo',
      addressRegion: 'Cairo Governorate',
      addressCountry: 'EG',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Egypt',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+20-2-25267173',
        contactType: 'sales',
        areaServed: 'EG',
        availableLanguage: ['English', 'Arabic'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+20-102-351-5373',
        contactType: 'technical support',
        areaServed: 'EG',
        availableLanguage: ['English', 'Arabic'],
      },
    ],
  };

  const websiteNode: JsonLdNode = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'Nour Medical',
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: ['en', 'ar'],
  };

  const breadcrumbItems: JsonLdNode[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: ROUTE_SEO_META['/'].breadcrumbLabel[locale],
      item: buildAbsoluteUrl('/', locale),
    },
  ];

  if (meta.canonicalPath !== '/') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: meta.breadcrumbLabel[locale],
      item: pageUrl,
    });
  }

  const graph: JsonLdNode[] = [
    organizationNode,
    websiteNode,
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
  ];

  if (meta.canonicalPath === '/products') {
    graph.push({
      '@type': 'ItemList',
      name:
        locale === 'ar'
          ? 'أجهزة التصوير التشخيصي الطبي من نور للهندسة الطبية'
          : 'Nour Medical Diagnostic Imaging Products',
      itemListElement: PRODUCTS_DATA.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: locale === 'ar' ? product.nameAr : product.name,
          description: locale === 'ar' ? product.overviewAr : product.overview,
          category: locale === 'ar' ? product.modalityLabelAr : product.modalityLabel,
          image: product.image.startsWith('http')
            ? product.image
            : `${SITE_URL}${product.image.replace(/^\/nour-medical/, '')}`,
          brand: {
            '@type': 'Brand',
            name: product.supplier,
          },
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            areaServed: 'EG',
            seller: { '@id': `${SITE_URL}/#organization` },
          },
        },
      })),
    });

    graph.push({
      '@type': 'FAQPage',
      mainEntity:
        locale === 'ar'
          ? [
              {
                '@type': 'Question',
                name: 'ما هي أجهزة التصوير الطبي التي توفرها شركة نور للهندسة الطبية؟',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'توفر الشركة أنظمة الرنين المغناطيسي 1.5T/3.0T، الأشعة المقطعية متعددة المقاطع (64/128/256 شريحة)، الأشعة الرقمية (DR)، الأشعة السينية، قسطرة القلب والأوعية الدموية (Cath-Lab)، أجهزة السي آرم الجراحية، أجهزة الموجات فوق الصوتية (السونار والدوبلر)، وأجهزة رسم القلب (ECO).',
                },
              },
              {
                '@type': 'Question',
                name: 'ما هي أبرز مزايا أشعة الموجات فوق الصوتية (السونار)؟',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'تتميز بأمان عالٍ بلا إشعاع مؤين لمتابعة الحمل والأطفال، تصوير فوري وحركي للقلب وتوجيه الإبر، وضوح الأنسجة الرخوة، تقييم تدفق الدم بالدوبلر، وتكلفة أقل وسرعة أكبر مقارنة بالرنين والمقطعية.',
                },
              },
            ]
          : [
              {
                '@type': 'Question',
                name: 'Which diagnostic imaging systems does Nour Medical supply in Egypt?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Nour Medical supplies 1.5T/3.0T MRI systems, 64/128/256-slice CT scanners, Digital Radiography (DR), X-Ray systems, Cath-Lab angiography suites, mobile surgical C-Arms, Ultrasound (sonography & Doppler), and ECO electrocardiography systems.',
                },
              },
              {
                '@type': 'Question',
                name: 'What are the key diagnostic advantages of Ultrasound imaging?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Ultrasound uses high-frequency sound waves with zero ionizing radiation, provides real-time dynamic imaging for heart valves and biopsy guidance, clearly shows soft tissues and fluids, evaluates blood flow via Doppler, and is typically faster and lower cost than MRI or CT.',
                },
              },
            ],
    });
  }

  if (meta.canonicalPath === '/services') {
    graph.push({
      '@type': 'Service',
      serviceType:
        locale === 'ar'
          ? 'صيانة وتوريد أجهزة الأشعة والتصوير الطبي'
          : 'Radiology Equipment Maintenance, AMC & Spare Parts',
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'Egypt' },
      description:
        locale === 'ar'
          ? ROUTE_SEO_META['/services'].description.ar
          : ROUTE_SEO_META['/services'].description.en,
    });
  }

  if (meta.canonicalPath === '/gallery') {
    const videos = GALLERY_DATA.filter((item) => Boolean(item.videoUrl));
    for (const video of videos) {
      const cleanVideoPath = (video.videoUrl ?? '').replace(/^\/nour-medical/, '');
      const cleanThumbPath = video.image.replace(/^\/nour-medical/, '');
      graph.push({
        '@type': 'VideoObject',
        name: locale === 'ar' && video.titleAr ? video.titleAr : video.title,
        description:
          locale === 'ar' && video.descriptionAr ? video.descriptionAr : video.description,
        thumbnailUrl: `${SITE_URL}${cleanThumbPath}`,
        contentUrl: `${SITE_URL}${cleanVideoPath}`,
        uploadDate: '2026-03-15',
        duration: 'PT1M4S',
        publisher: { '@id': `${SITE_URL}/#organization` },
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
