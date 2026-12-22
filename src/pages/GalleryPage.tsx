import React, { useState, useEffect, useCallback } from 'react';
import { PageTransition } from '../components/templates/PageTransition';
import { SectionHeading } from '../components/atoms/SectionHeading';
import { GalleryCard } from '../components/molecules/GalleryCard';
import {
  GALLERY_CATEGORIES,
  GALLERY_DATA,
  type GalleryItem,
  type GalleryCategoryType,
} from '../data/galleryData';
import {
  Image as ImageIcon,
  Film,
  LayoutGrid,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
} from 'lucide-react';
import { useLanguage } from '../i18n';

type MediaTypeFilter = 'all' | 'photos' | 'videos';

const isDirectVideoFile = (url: string): boolean => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

export const GalleryPage: React.FC = () => {
  const { locale, t } = useLanguage();
  const isAr = locale === 'ar';
  const [activeMediaType, setActiveMediaType] = useState<MediaTypeFilter>('all');
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryType | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [modalImageIndex, setModalImageIndex] = useState<number>(0);

  const categoryFilteredItems =
    activeCategory === 'all'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  const videoItems = categoryFilteredItems.filter((item) => Boolean(item.videoUrl));
  const photoItems = categoryFilteredItems.filter((item) => !item.videoUrl);

  const showVideos =
    activeMediaType === 'videos' || (activeMediaType === 'all' && videoItems.length > 0);
  const showPhotos =
    activeMediaType === 'photos' || (activeMediaType === 'all' && photoItems.length > 0);

  const handleSelectCard = (item: GalleryItem, initialIndex: number): void => {
    setSelectedItem(item);
    setModalImageIndex(initialIndex);
  };

  const modalImages = selectedItem
    ? selectedItem.images && selectedItem.images.length > 0
      ? selectedItem.images
      : [selectedItem.image]
    : [];

  const handleModalPrev = useCallback((): void => {
    if (modalImages.length <= 1) return;
    setModalImageIndex((prev) => (prev === 0 ? modalImages.length - 1 : prev - 1));
  }, [modalImages.length]);

  const handleModalNext = useCallback((): void => {
    if (modalImages.length <= 1) return;
    setModalImageIndex((prev) => (prev === modalImages.length - 1 ? 0 : prev + 1));
  }, [modalImages.length]);

  // Keyboard navigation and body scroll lock for lightbox
  useEffect(() => {
    if (!selectedItem) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowLeft') {
        handleModalPrev();
      } else if (e.key === 'ArrowRight') {
        handleModalNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, handleModalPrev, handleModalNext]);

  const currentModalImage = modalImages[modalImageIndex] ?? selectedItem?.image;
  const currentModalDetail = selectedItem?.imageDetails?.[modalImageIndex];

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="bg-gradient-to-b from-white to-warm-white bg-[image:var(--bg-hero-light)] hero-section-pad pb-14 md:pb-16 relative overflow-hidden border-b border-gray-light">
        {/* Ambient Subtle Medical Grid & Upper-Right Warm Accent Glow */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,22,40,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,22,40,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
        <div className="absolute -right-[6%] -top-[18%] w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.035)_0%,rgba(251,146,60,0.015)_42%,transparent_72%)] pointer-events-none" />

        <div className="container relative z-10">
          <SectionHeading
            eyebrow={t('gallery.heroBadge')}
            title={t('gallery.title')}
            subtitle={t('gallery.subtitle')}
            theme="light"
          />
        </div>
      </section>

      <div className="bg-white text-text-body pt-12 pb-32 min-h-[80vh]">
        <div className="container">
          {/* Segmented Media Type Switcher (All | Photos | Videos) */}
          <div className="flex flex-col items-center gap-6 mb-14">
            <div
              role="tablist"
              aria-label={t('gallery.title')}
              className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-warm-white border border-gray-light shadow-[0_2px_12px_rgba(10,22,40,0.05)]"
            >
              {[
                {
                  id: 'all' as const,
                  label: t('gallery.mediaAll'),
                  count: categoryFilteredItems.length,
                  Icon: LayoutGrid,
                },
                {
                  id: 'videos' as const,
                  label: t('gallery.mediaVideos'),
                  count: videoItems.length,
                  Icon: Film,
                },
                {
                  id: 'photos' as const,
                  label: t('gallery.mediaPhotos'),
                  count: photoItems.length,
                  Icon: ImageIcon,
                },
              ].map(({ id, label, count, Icon }) => {
                const isActive = activeMediaType === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveMediaType(id)}
                    className={`min-h-[44px] px-5 sm:px-6 py-2.5 rounded-xl font-body text-sm sm:text-base font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-accent focus-visible:ring-offset-1 ${
                      isActive
                        ? 'bg-navy text-white shadow-[0_6px_18px_rgba(10,22,40,0.2)]'
                        : 'bg-transparent text-navy hover:bg-white/80 hover:text-orange-accent'
                    }`}
                  >
                    <Icon size={17} className={isActive ? 'text-orange-accent' : 'text-navy/70'} />
                    <span>{label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-mono text-xs font-bold ${
                        isActive ? 'bg-white/15 text-orange-accent' : 'bg-gray-light/70 text-navy/80'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center justify-center flex-wrap gap-2.5">
              {GALLERY_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                const count =
                  cat.id === 'all'
                    ? GALLERY_DATA.length
                    : GALLERY_DATA.filter((i) => i.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-[40px] px-4 sm:px-5 py-2 rounded-full font-mono text-xs sm:text-sm font-semibold tracking-wide uppercase transition-all duration-200 flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-accent ${
                      isActive
                        ? 'border-[1.5px] border-orange-accent bg-orange-accent text-white shadow-[0_4px_14px_rgba(249,115,22,0.25)]'
                        : 'border border-gray-light bg-white text-navy hover:border-orange-accent/50'
                    }`}
                  >
                    {isAr ? cat.labelAr : cat.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── FEATURED VIDEOS SECTION ────────────────────────── */}
          {showVideos && (
            <section
              aria-labelledby="gallery-videos-heading"
              className={showPhotos ? 'mb-16 pb-16 border-b border-gray-light' : ''}
            >
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-navy text-orange-accent flex items-center justify-center shrink-0 shadow-sm">
                    <Film size={20} />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="gallery-videos-heading"
                      className="font-heading text-2xl sm:text-3xl font-bold text-navy leading-tight flex items-center gap-2.5 flex-wrap"
                    >
                      <span>{t('gallery.videosSectionTitle')}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-subtle text-orange-accent font-mono text-xs font-bold">
                        {videoItems.length}
                      </span>
                    </h2>
                    <p className="font-body text-sm sm:text-base text-navy/80 mt-1">
                      {t('gallery.videosSectionSubtitle')}
                    </p>
                  </div>
                </div>
              </div>

              {videoItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                  {videoItems.map((item) => (
                    <GalleryCard
                      key={item.id}
                      item={item}
                      onSelect={(selected, initialIndex) => handleSelectCard(selected, initialIndex)}
                    />
                  ))}
                </div>
              ) : (
                <div className="p-10 rounded-2xl bg-warm-white border border-dashed border-gray-light text-center">
                  <div className="w-12 h-12 rounded-full bg-white border border-gray-light text-navy/60 flex items-center justify-center mx-auto mb-3">
                    <Film size={20} />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy mb-1">
                    {t('gallery.noVideosTitle')}
                  </h3>
                  <p className="font-body text-sm text-navy/75">
                    {t('gallery.noVideosDesc')}
                  </p>
                </div>
              )}
            </section>
          )}

          {/* ── PHOTO ARCHIVE SECTION ──────────────────────────── */}
          {showPhotos && (
            <section aria-labelledby="gallery-photos-heading">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-orange-subtle text-orange-accent flex items-center justify-center shrink-0 border border-orange-accent/20">
                    <ImageIcon size={20} />
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="gallery-photos-heading"
                      className="font-heading text-2xl sm:text-3xl font-bold text-navy leading-tight flex items-center gap-2.5 flex-wrap"
                    >
                      <span>{t('gallery.photosSectionTitle')}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-warm-white border border-gray-light text-navy font-mono text-xs font-bold">
                        {photoItems.length}
                      </span>
                    </h2>
                    <p className="font-body text-sm sm:text-base text-navy/80 mt-1">
                      {t('gallery.photosSectionSubtitle')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-6 sm:gap-8">
                {photoItems.map((item) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    onSelect={(selected, initialIndex) => handleSelectCard(selected, initialIndex)}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Modal Lightbox for Image / Video (Enhanced Multi-Photo Viewer) */}
        {selectedItem && (
          <div
            data-lenis-prevent
            className="fixed inset-0 z-[1000] bg-navy/80 backdrop-blur-md overflow-hidden overscroll-contain flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedItem(null)}
          >
            <div
              data-lenis-prevent
              className="relative w-full max-w-[960px] max-h-[88vh] bg-white border border-gray-light rounded-2xl flex flex-col overflow-hidden shadow-[0_25px_60px_rgba(10,22,40,0.4)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button (Pinned above scrollable body) */}
              <button
                onClick={() => setSelectedItem(null)}
                aria-label={t('common.close')}
                className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-30 w-10 h-10 rounded-full bg-navy/90 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 hover:bg-orange-accent transition-all duration-200"
              >
                <X size={20} />
              </button>

              {/* Scrollable Modal Body */}
              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain"
              >
              {/* Media Container with Next / Prev Overlay */}
              {selectedItem.videoUrl ? (
                isDirectVideoFile(selectedItem.videoUrl) ? (
                  <div className="relative w-full bg-navy-dark flex items-center justify-center p-2 sm:p-4 max-h-[65vh]">
                    <video
                      key={selectedItem.videoUrl}
                      src={selectedItem.videoUrl}
                      poster={selectedItem.image}
                      controls
                      autoPlay
                      playsInline
                      className="max-w-full max-h-[60vh] w-auto h-auto rounded-lg shadow-2xl object-contain"
                    />
                  </div>
                ) : (
                  <div className="relative pb-[56.25%] h-0 overflow-hidden bg-black">
                    <iframe
                      src={`${selectedItem.videoUrl}?autoplay=1`}
                      title={selectedItem.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute top-0 left-0 w-full h-full border-none"
                    />
                  </div>
                )
              ) : (
                <div className="relative w-full h-[clamp(260px,48vh,460px)] overflow-hidden bg-navy flex items-center justify-center p-3 sm:p-5">
                  <img
                    key={currentModalImage}
                    src={currentModalImage}
                    alt={currentModalDetail?.caption || selectedItem.title}
                    className="max-w-full max-h-full w-auto h-auto object-contain transition-opacity duration-300"
                  />

                  {/* Left Arrow Button in Modal */}
                  {modalImages.length > 1 && (
                    <button
                      type="button"
                      aria-label={t('gallery.prevPhoto')}
                      onClick={handleModalPrev}
                      className="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-navy/80 backdrop-blur-md border border-white/25 text-white flex items-center justify-center cursor-pointer shadow-xl hover:bg-blue-medical hover:scale-110 transition-all duration-200 z-10"
                    >
                      <ChevronLeft size={24} />
                    </button>
                  )}

                  {/* Right Arrow Button in Modal */}
                  {modalImages.length > 1 && (
                    <button
                      type="button"
                      aria-label={t('gallery.nextPhoto')}
                      onClick={handleModalNext}
                      className="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-navy/80 backdrop-blur-md border border-white/25 text-white flex items-center justify-center cursor-pointer shadow-xl hover:bg-blue-medical hover:scale-110 transition-all duration-200 z-10"
                    >
                      <ChevronRight size={24} />
                    </button>
                  )}

                  {/* Photo Counter Pill inside Modal */}
                  {modalImages.length > 1 && (
                    <div className="absolute bottom-4 right-5 px-3.5 py-1.5 rounded-full bg-navy/85 backdrop-blur-md border border-white/20 text-white font-body text-xs font-semibold flex items-center gap-1.5 z-10">
                      <ImageIcon size={14} className="text-orange-accent" />
                      <span>
                        {t('gallery.photoLabel')} {modalImageIndex + 1} {t('gallery.photoOf')} {modalImages.length}
                      </span>
                    </div>
                  )}

                  {/* Caption Overlay if available */}
                  {currentModalDetail?.caption && (
                    <div className="absolute bottom-4 left-5 px-3.5 py-1.5 rounded-xl bg-navy/85 backdrop-blur-md border border-white/15 text-orange-accent font-body text-xs font-semibold max-w-[60%] truncate z-10">
                      {currentModalDetail.caption}
                    </div>
                  )}
                </div>
              )}

              {/* Thumbnail Strip inside Modal */}
              {modalImages.length > 1 && (
                <div className="px-5 py-3 bg-navy border-b border-white/10 flex gap-2.5 overflow-x-auto scrollbar-thin">
                  {modalImages.map((thumbSrc, idx) => {
                    const isCurrent = idx === modalImageIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`${t('gallery.selectPhoto')} ${idx + 1}`}
                        onClick={() => setModalImageIndex(idx)}
                        className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden p-0 bg-transparent cursor-pointer transition-all duration-200 ${
                          isCurrent
                            ? 'border-2 border-orange-accent scale-105 opacity-100'
                            : 'border-2 border-white/20 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={thumbSrc}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Info Container */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-3.5 flex-wrap">
                  <span className="px-3.5 py-1 rounded-xl bg-navy text-orange-accent font-mono text-xs font-bold uppercase">
                    {(() => {
                    const catObj = GALLERY_CATEGORIES.find((c) => c.id === selectedItem.category);
                    return isAr && catObj?.labelAr ? catObj.labelAr : selectedItem.categoryLabel;
                  })()}
                  </span>
                  <span className="font-mono text-sm text-navy font-medium flex items-center gap-1.5">
                    <MapPin size={14} className="text-orange-accent" />
                    {isAr && selectedItem.locationAr ? selectedItem.locationAr : selectedItem.location} · <Calendar size={14} className="text-orange-accent" /> {isAr && selectedItem.dateAr ? selectedItem.dateAr : selectedItem.date}
                  </span>
                </div>

                <h2 className="font-heading text-2xl font-bold text-navy mb-3">
                  {isAr && selectedItem.titleAr ? selectedItem.titleAr : selectedItem.title}
                </h2>

                <p className="font-body text-base leading-[1.7] text-navy mb-0">
                  {isAr && selectedItem.descriptionAr ? selectedItem.descriptionAr : selectedItem.description}
                </p>
              </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
};
