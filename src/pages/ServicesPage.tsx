import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Wrench,
  Package,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  X,
} from 'lucide-react';
import { COMPANY_CONTACT } from '../data/companyData';
import { useReveal } from '../hooks/useReveal';
import { useLanguage } from '../i18n';

export const ServicesPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedAmcImage, setSelectedAmcImage] = useState<{
    images: string[];
    index: number;
    alt: string;
  } | null>(null);
  const { ref: overviewRef, visible: overviewVisible } = useReveal();
  const { ref: maintenanceRef, visible: maintenanceVisible } = useReveal();
  const { ref: amcRef, visible: amcVisible } = useReveal();
  const { ref: installRef, visible: installVisible } = useReveal();
  const { ref: infraRef, visible: infraVisible } = useReveal();
  const { ref: philosophyRef, visible: philosophyVisible } = useReveal();

  const location = useLocation();

  useEffect(() => {
    if (!selectedAmcImage) return;
    const closeOnEscape = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setSelectedAmcImage(null);
      if (event.key === 'ArrowLeft') {
        setSelectedAmcImage((current) => current && ({
          ...current,
          index: (current.index - 1 + current.images.length) % current.images.length,
        }));
      }
      if (event.key === 'ArrowRight') {
        setSelectedAmcImage((current) => current && ({
          ...current,
          index: (current.index + 1) % current.images.length,
        }));
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedAmcImage]);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  const scrollToSection = (id: string): void => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const servicesData = [
    {
      number: '01',
      id: 'maintenance-support',
      title: t('services.service1Title'),
      tag: t('services.service1Tag'),
      headline: t('services.service1Headline'),
      description: t('services.service1Desc'),
      highlights: [
        { title: t('services.service1H2Title'), desc: t('services.service1H2Desc') },
        { title: t('services.service1H3Title'), desc: t('services.service1H3Desc') },
      ],
      badge: t('services.service1Badge'),
      link: '/services#maintenance',
      linkText: t('services.service1LinkText'),
    },
    {
      number: '02',
      id: 'device-parts-supplier',
      title: t('services.service2Title'),
      tag: t('services.service2Tag'),
      headline: t('services.service2Headline'),
      description: t('services.service2Desc'),
      highlights: [
        { title: t('services.service2H1Title'), desc: t('services.service2H1Desc') },
        { title: t('services.service2H2Title'), desc: t('services.service2H2Desc') },
        { title: t('services.service2H3Title'), desc: t('services.service2H3Desc') },
      ],
      badge: t('services.service2Badge'),
      link: '/products',
      linkText: t('services.service2LinkText'),
    },
  ];

  const AMC_SYSTEMS = [
    {
      title: t('maintenance.amcCathLabTitle'),
      badge: t('maintenance.amcModalityLabel'),
      description: t('maintenance.amcCathLabDesc'),
      images: [
        'images/services/cath-lab/cath-lab-01.png',
        'images/services/cath-lab/cath-lab-02.png',
        'images/services/cath-lab/cath-lab-03.png',
        'images/services/cath-lab/cath-lab-04.png',
        'images/services/cath-lab/cath-lab-05.png',
      ],
    },
    {
      title: t('maintenance.amcCArmTitle'),
      badge: t('maintenance.amcModalityLabel'),
      description: t('maintenance.amcCArmDesc'),
      images: [
        'images/services/c-arm/c-arm-01.png',
        'images/services/c-arm/c-arm-02.png',
        'images/services/cath-lab/cath-lab-05.png',
      ],
    },
    {
      title: t('maintenance.amcDrTitle'),
      badge: t('maintenance.amcModalityLabel'),
      description: t('maintenance.amcDrDesc'),
      images: [
        'images/products/dr-radmedix-usa.png',
        'images/products/dr-innocare-taiwan-1.png',
        'images/products/dr-innocare-taiwan-2.png',
        'images/products/dr-innocare-taiwan-3.png',
        'images/products/dr-innocare-taiwan-4.png',
      ],
    },
    {
      title: t('maintenance.amcCtTitle'),
      badge: t('maintenance.amcModalityLabel'),
      description: t('maintenance.amcCtDesc'),
      images: [
        'images/services/ct-scanner/ct-scanner-01.png',
        'images/services/ct-scanner/ct-scanner-02.png',
        'images/services/ct-scanner/ct-scanner-03.png',
        'images/services/ct-scanner/ct-scanner-04.png',
      ],
    },
    {
      title: t('maintenance.amcMriTitle'),
      badge: t('maintenance.amcModalityLabel'),
      description: t('maintenance.amcMriDesc'),
      images: [
        'images/services/mri/mri-01.png',
        'images/services/mri/mri-02.png',
        'images/services/mri/mri-03.png',
        'images/services/mri/mri-04.png',
      ],
    },
  ];

  const INSTALLATION_MODALITIES = [
    {
      label: t('maintenance.installCathLab'),
      description: t('maintenance.installCathLabDesc'),
    },
    {
      label: t('maintenance.installDr'),
      description: t('maintenance.installDrDesc'),
    },
    {
      label: t('maintenance.installCt'),
      description: t('maintenance.installCtDesc'),
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-b from-white to-warm-white bg-[image:var(--bg-hero-light)] hero-section-pad pb-14 md:pb-16 text-navy relative overflow-hidden border-b border-gray-light z-[1]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,22,40,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,22,40,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
        <div className="absolute -right-[6%] -top-[18%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.035)_0%,rgba(251,146,60,0.015)_42%,transparent_72%)] pointer-events-none" />

        <div className="container relative z-10">
          <div className="section-label">
            {t('services.heroBadge')}
          </div>
          <h1 className="font-heading text-[clamp(2.25rem,3.6vw,3.375rem)] font-bold text-navy tracking-tight leading-[1.16] max-w-[1040px] mb-6">
            {t('services.heroTitle')}
          </h1>
          <p className="font-body text-base md:text-lg leading-[1.7] text-navy max-w-[860px]">
            {t('services.subtitle')}
          </p>

          {/* Jump Anchors */}
          <div className="flex gap-3 mt-12 flex-wrap">
            {[
              { label: t('services.navOverview'), id: 'overview' },
              { label: t('services.navMaintenance'), id: 'maintenance' },
              { label: t('services.navAmc'), id: 'amc' },
              { label: t('services.navInstallation'), id: 'installation-records' },
              { label: t('services.navInfrastructure'), id: 'parts-infrastructure' },
            ].map((anchor) => (
              <button
                key={anchor.id}
                onClick={() => scrollToSection(anchor.id)}
                className="font-body text-sm tracking-wide text-navy font-semibold bg-white px-4.5 py-2.5 rounded-full border border-gray-light cursor-pointer shadow-[0_2px_8px_rgba(10,22,40,0.04)] hover:border-orange-accent hover:text-orange-accent transition-colors"
              >
                &darr; {anchor.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Overview — Core Capabilities */}
      <section
        id="overview"
        ref={overviewRef}
        className={`py-[var(--section-gap)] bg-white motion-safe:transition-opacity motion-safe:duration-700 ease-out ${
          overviewVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container">
          <div className="mb-12">
            <div className="section-label">{t('services.pillarsLabel')}</div>
            <h2 className="font-heading text-[clamp(1.875rem,2.7vw,2.75rem)] font-bold text-navy tracking-tight leading-tight">
              {t('services.pillarsTitle')}
            </h2>
          </div>

          <div className="flex flex-col gap-14">
            {servicesData.map((svc, i) => (
              <div
                key={svc.id}
                id={svc.id}
                className={`grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 lg:gap-16 items-start pb-14 ${
                  i < servicesData.length - 1 ? 'border-b border-gray-light' : ''
                } transition-all duration-500 ${
                  overviewVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{
                  transitionDelay: `${i * 0.15}s`,
                }}
              >
                <div className="min-w-0">
                  <div className="font-heading text-3xl md:text-4xl font-bold text-navy leading-none mb-4">
                    {svc.number}
                  </div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-navy tracking-tight mb-2 break-words">
                    {svc.title}
                  </h3>
                  <div className="font-body text-xs tracking-widest uppercase text-navy/80 font-bold mb-4">
                    {svc.tag}
                  </div>
                  <span className="inline-block px-3.5 py-1.5 bg-warm-neutral text-navy font-body text-xs rounded font-semibold">
                    {svc.badge}
                  </span>
                </div>

                <div className="min-w-0">
                  <h4 className="font-heading text-xl font-bold text-navy tracking-tight mb-3 break-words">
                    {svc.headline}
                  </h4>
                  <p className="font-body text-base leading-[1.7] text-navy mb-7 max-w-[820px] break-words">
                    {svc.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {svc.highlights.map((h) => (
                      <div
                        key={h.title}
                        className="p-5 bg-warm-white rounded-xl border border-warm-neutral min-w-0"
                      >
                        <h5 className="font-heading text-base font-bold text-navy mb-2 break-words">
                          {h.title}
                        </h5>
                        <p className="font-body text-base leading-relaxed text-navy m-0 break-words">
                          {h.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={svc.link}
                    className="btn btn-outline gap-2"
                  >
                    {svc.linkText}
                    <ArrowRight size={15} className="shrink-0 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Universal Multi-Vendor Maintenance Section */}
      <section
        id="maintenance"
        ref={maintenanceRef}
        className={`py-[var(--section-gap)] bg-warm-white border-t border-gray-light motion-safe:transition-opacity motion-safe:duration-700 ease-out ${
          maintenanceVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container">
          <div className="mb-12">
            <div className="section-label">{t('services.navMaintenance')}</div>
            <h2 className="font-heading text-[clamp(1.875rem,2.7vw,2.75rem)] font-bold text-navy tracking-tight mb-4">
              {t('services.commitHeading')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Commitment 1: Multi-Vendor Service */}
            <div className="bg-white border border-warm-neutral rounded-[20px] p-6 sm:p-8 md:p-[30px] min-w-0 flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-orange-accent hover:shadow-[0_12px_30px_rgba(249,115,22,0.08)] transition-all duration-300">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-subtle text-orange-accent font-body text-xs font-bold tracking-wide mb-4.5 w-fit">
                <Wrench size={14} />
                {t('maintenance.commit1Badge')}
              </div>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-navy mb-3 leading-snug break-words">
                {t('maintenance.commit1Title')}
              </h3>
              <p className="font-body text-base leading-[1.65] text-navy mb-4 break-words">
                {t('maintenance.commit1Desc')}
              </p>
              <div className="flex items-center gap-2 mt-auto text-navy font-semibold text-sm font-body">
                <CheckCircle2 size={16} className="text-orange-accent shrink-0" />
                {t('maintenance.commit1Foot')}
              </div>
            </div>

            {/* Commitment 2: Spare Parts for All Supported Modalities */}
            <div className="bg-white border border-warm-neutral rounded-[20px] p-6 sm:p-8 md:p-[30px] min-w-0 flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-orange-accent hover:shadow-[0_12px_30px_rgba(249,115,22,0.08)] transition-all duration-300">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-subtle text-orange-accent font-body text-xs font-bold tracking-wide mb-4.5 w-fit">
                <Package size={14} />
                {t('maintenance.commit2Badge')}
              </div>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-navy mb-3 leading-snug break-words">
                {t('maintenance.commit2Title')}
              </h3>
              <p className="font-body text-base leading-[1.65] text-navy mb-4 break-words">
                {t('maintenance.commit2Desc')}
              </p>
              <div className="flex items-center gap-2 mt-auto text-navy font-semibold text-sm font-body">
                <ShieldCheck size={16} className="text-orange-accent shrink-0" />
                {t('maintenance.commit2Foot')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AMC Portfolio */}
      <section
        id="amc"
        ref={amcRef}
        className={`py-[var(--section-gap)] bg-white motion-safe:transition-opacity motion-safe:duration-700 ease-out ${
          amcVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container">
          <div className="mb-12">
            <div className="section-label">{t('services.amcSectionLabel')}</div>
            <h2 className="font-heading text-[clamp(1.875rem,2.7vw,2.75rem)] font-bold text-navy tracking-tight mb-4">
              {t('services.amcSectionTitle')}
            </h2>
            <p className="font-body text-base leading-[1.7] text-navy max-w-[780px]">
              {t('services.amcSectionDesc')}
            </p>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-6">
            {AMC_SYSTEMS.map((sys, i) => (
              <div
                key={sys.title}
                className={`p-6 sm:p-8 sm:px-7 bg-warm-white rounded-2xl border border-warm-neutral min-w-0 flex flex-col transition-all duration-500 hover:border-orange-accent hover:shadow-[0_10px_25px_rgba(249,115,22,0.08)] ${
                  amcVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
                style={{
                  transitionDelay: `${i * 0.1}s`,
                }}
              >
                <div className="font-body text-xs tracking-widest uppercase text-navy font-bold mb-3">
                  {sys.badge}
                </div>
                <h3 className="font-heading text-xl font-bold text-navy mb-2.5 leading-snug break-words">
                  {sys.title}
                </h3>
                <p className="font-body text-base leading-relaxed text-navy m-0 break-words">
                  {sys.description}
                </p>
                {sys.images.length > 0 && (
                  <div className="mt-4 flex flex-nowrap gap-1 overflow-x-auto" aria-label={`${sys.title} images`}>
                    {sys.images.map((src, imageIndex) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setSelectedAmcImage({
                          images: sys.images.map((imageSrc) => `${import.meta.env.BASE_URL}${imageSrc}`),
                          index: imageIndex,
                          alt: sys.title,
                        })}
                        aria-label={`Open ${sys.title} image ${imageIndex + 1}`}
                        className="h-7 w-7 shrink-0 overflow-hidden rounded-md border border-warm-neutral bg-white cursor-zoom-in"
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}${src}`}
                          alt={`${sys.title} ${imageIndex + 1}`}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System Installation Track Record */}
      <section
        id="installation-records"
        ref={installRef}
        className={`py-[var(--section-gap)] bg-warm-white border-t border-gray-light motion-safe:transition-opacity motion-safe:duration-700 ease-out ${installVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="container">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-10 lg:gap-24 items-start">
            <div className="min-w-0">
              <div className="section-label">{t('services.installTrackLabel')}</div>
              <h2 className="font-heading text-[clamp(1.875rem,2.7vw,2.75rem)] font-bold text-navy tracking-tight leading-tight mb-5">
                {t('services.installTrackTitle')}
              </h2>
              <p className="font-body text-base leading-[1.7] text-navy mb-6">
                {t('services.installTrackP1')}
              </p>
              <p className="font-body text-base leading-[1.7] text-navy">
                {t('services.installTrackP2')}
              </p>
            </div>

            <div className="flex flex-col min-w-0">
              {INSTALLATION_MODALITIES.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col py-6 border-b border-gray-light motion-safe:transition-all motion-safe:duration-500 ${
                    installVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{
                    transitionDelay: `${i * 0.1}s`,
                  }}
                >
                  <span className="font-heading text-xl text-navy font-bold mb-1">
                    {stat.label}
                  </span>
                  <span className="font-body text-base text-navy">
                    {stat.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Parts Infrastructure — 1,400 m² Maadi Facility */}
      <section
        id="parts-infrastructure"
        ref={infraRef}
        className={`py-[var(--section-gap)] bg-warm-neutral motion-safe:transition-opacity motion-safe:duration-700 ease-out ${infraVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="container">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-10 lg:gap-24 items-center">
            <div className="min-w-0">
              <div className="section-label mb-6">
                {t('services.infraSectionLabel')}
              </div>
              <h2 className="font-heading text-[clamp(1.875rem,2.7vw,2.75rem)] font-bold text-navy leading-tight tracking-tight mb-4">
                {t('services.infraSectionTitle')}
              </h2>
              <div className="font-body text-sm tracking-widest uppercase text-navy font-bold mb-8">
                {t('services.infraSectionSubtitle')}
              </div>
            </div>

            <div className="min-w-0">
              <h3 className="font-heading text-xl md:text-2xl font-bold text-navy tracking-tight leading-snug mb-5 break-words">
                {t('services.infraHeading')}
              </h3>
              <p className="font-body text-base leading-[1.7] text-navy mb-8 break-words">
                {t('services.infraDesc')}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn btn-primary gap-2">
                  {t('services.infraRequestBtn')}
                  <ArrowRight size={15} className="shrink-0 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Philosophy */}
      <section
        id="philosophy"
        ref={philosophyRef}
        className={`py-[var(--section-gap)] bg-warm-white motion-safe:transition-opacity motion-safe:duration-700 ease-out ${philosophyVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="container">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-10 lg:gap-24 items-center">
            <div>
              <div className="section-label">{t('services.philosophyLabel')}</div>
              <h2 className="font-heading text-[clamp(1.875rem,2.7vw,2.75rem)] font-bold text-navy tracking-tight leading-tight">
                {t('services.philosophyTitle')}
              </h2>
            </div>
            <div>
              <blockquote className="font-heading text-lg md:text-xl text-navy leading-snug border-l-[3px] border-orange-accent pl-7 rtl:border-l-0 rtl:border-r-[3px] rtl:pl-0 rtl:pr-7 mb-6">
                {t('services.philosophyQuote')}
              </blockquote>
              <p className="font-body text-base leading-[1.7] text-navy">
                {t('services.philosophyDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Hotline / Consultation CTA Banner */}
      <section className="py-20 bg-navy">
        <div className="container flex justify-between items-center flex-wrap gap-8">
          <div>
            <div className="section-label text-white/80 mb-4">
              {t('services.bannerLabel')}
            </div>
            <h2 className="font-heading text-[clamp(1.875rem,2.7vw,2.75rem)] font-bold text-white tracking-tight max-w-[720px]">
              {t('services.bannerTitle')}
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="btn btn-primary gap-2 shrink-0"
            >
              {t('services.bannerBtn')}
              <ArrowRight size={15} />
            </Link>
            <a
              href={`tel:${COMPANY_CONTACT.phone[0].replace(/\s/g, '')}`}
              className="btn btn-outline-white gap-2 shrink-0"
            >
              <PhoneCall size={15} />
              {t('services.bannerPhone')}
            </a>
          </div>
        </div>
      </section>

      {selectedAmcImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAmcImage.alt}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-navy/85 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedAmcImage(null);
          }}
        >
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setSelectedAmcImage(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow-lg hover:bg-warm-white"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => setSelectedAmcImage((current) => current && ({
              ...current,
              index: (current.index - 1 + current.images.length) % current.images.length,
            }))}
            className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-lg hover:bg-white"
          >
            <ArrowLeft size={24} />
          </button>
          <img
            src={selectedAmcImage.images[selectedAmcImage.index]}
            alt={`${selectedAmcImage.alt} ${selectedAmcImage.index + 1}`}
            className="max-h-[90vh] max-w-[94vw] rounded-xl object-contain shadow-2xl"
          />
          <button
            type="button"
            aria-label="Next image"
            onClick={() => setSelectedAmcImage((current) => current && ({
              ...current,
              index: (current.index + 1) % current.images.length,
            }))}
            className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-lg hover:bg-white"
          >
            <ArrowRight size={24} />
          </button>
        </div>
      )}
    </>
  );
};
