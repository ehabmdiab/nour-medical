import React, { useState } from 'react';
import type { GalleryItem } from '../../data/galleryData';
import { GALLERY_CATEGORIES } from '../../data/galleryData';
import { useLanguage } from '../../i18n';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  MapPin,
  Calendar,
  Play,
  Film,
} from 'lucide-react';

interface GalleryCardProps {
  item: GalleryItem;
  onSelect: (item: GalleryItem, initialIndex: number) => void;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({ item, onSelect }) => {
  const { locale, t } = useLanguage();
  const isAr = locale === 'ar';
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const catObj = GALLERY_CATEGORIES.find((c) => c.id === item.category);
  const displayCategoryLabel = isAr && catObj?.labelAr ? catObj.labelAr : item.categoryLabel;
  const displayTitle = isAr && item.titleAr ? item.titleAr : item.title;
  const displayDesc = isAr && item.descriptionAr ? item.descriptionAr : item.description;
  const displayLocation = isAr && item.locationAr ? item.locationAr : item.location;
  const displayDate = isAr && item.dateAr ? item.dateAr : item.date;
  const isVideo = Boolean(item.videoUrl);

  const images = item.images && item.images.length > 0 ? item.images : [item.image];
  const hasMultipleImages = images.length > 1;
  const currentImage = images[currentImageIndex] ?? item.image;
  const currentDetail = item.imageDetails?.[currentImageIndex];
  const hasSpecificCaption =
    currentDetail?.caption &&
    currentDetail.caption !== item.title &&
    !currentDetail.caption.includes(item.title);

  const handlePrev = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (e: React.MouseEvent<HTMLButtonElement>, index: number): void => {
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item, currentImageIndex)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item, currentImageIndex);
        }
      }}
      className="group w-full min-w-0 bg-white border border-warm-neutral rounded-[20px] overflow-hidden cursor-pointer transition-all duration-300 relative flex flex-col shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(10,22,40,0.12)] hover:border-orange-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-accent focus-visible:ring-offset-2"
    >
      {/* Media Container with Carousel Controls */}
      <div className={`relative w-full overflow-hidden ${isVideo ? 'h-[280px] bg-navy-dark' : 'h-[250px] bg-warm-white'}`}>
        <img
          key={currentImage}
          src={currentImage}
          alt={currentDetail?.caption || item.title}
          loading="lazy"
          decoding="async"
          className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
            isVideo ? 'object-cover object-center opacity-90 group-hover:opacity-100' : 'object-cover object-[center_20%]'
          }`}
        />

        {/* Subtle Dark Vignette / Gradient */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            isVideo
              ? 'bg-gradient-to-b from-navy/50 via-navy/20 to-navy/70'
              : 'bg-gradient-to-b from-navy/40 via-transparent to-navy/50'
          }`}
        />

        {/* Category & Media Count / Duration Badges */}
        <div className="absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2 pointer-events-none z-[2]">
          <span className="px-3.5 py-1 rounded-xl bg-navy/90 backdrop-blur-sm border border-white/15 text-orange-accent font-mono text-xs font-bold tracking-wider uppercase shadow-md max-w-full break-words">
            {displayCategoryLabel}
          </span>

          {isVideo ? (
            <div className="px-3 py-1 rounded-xl bg-orange-accent text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-md shrink-0">
              <Film size={13} className="shrink-0" />
              <span>
                {t('gallery.videoBadge')}
                {item.duration ? ` • ${item.duration}` : ''}
              </span>
            </div>
          ) : (
            hasMultipleImages && (
              <div className="px-3 py-1 rounded-xl bg-navy/85 backdrop-blur-sm border border-white/15 text-white font-mono text-xs font-semibold flex items-center gap-1.5 shadow-md shrink-0">
                <ImageIcon size={13} className="text-orange-accent shrink-0" />
                <span>
                  {currentImageIndex + 1} / {images.length}
                </span>
              </div>
            )
          )}
        </div>

        {/* Left Arrow Button */}
        {hasMultipleImages && (
          <button
            type="button"
            aria-label="Previous image"
            onClick={handlePrev}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-navy/75 backdrop-blur-md border border-white/25 text-white flex items-center justify-center cursor-pointer shadow-lg hover:bg-blue-medical hover:scale-110 transition-all duration-200 z-[4]"
          >
            <ChevronLeft size={19} />
          </button>
        )}

        {/* Right Arrow Button */}
        {hasMultipleImages && (
          <button
            type="button"
            aria-label="Next image"
            onClick={handleNext}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-navy/75 backdrop-blur-md border border-white/25 text-white flex items-center justify-center cursor-pointer shadow-lg hover:bg-blue-medical hover:scale-110 transition-all duration-200 z-[4]"
          >
            <ChevronRight size={19} />
          </button>
        )}

        {/* Video Play Badge if videoUrl */}
        {isVideo && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-orange-accent text-white ring-4 ring-white/30 flex items-center justify-center shadow-[0_12px_30px_rgba(249,115,22,0.45)] transition-transform duration-300 group-hover:scale-110 z-[2]">
            <Play size={26} className="fill-white ml-0.5 rtl:ml-0 rtl:mr-0.5" />
          </div>
        )}

        {/* Watch Video Pill Hint */}
        {isVideo && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-navy/85 backdrop-blur-md border border-white/20 text-white font-body text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-lg z-[2] whitespace-nowrap">
            <Play size={12} className="text-orange-accent fill-orange-accent" />
            <span>{t('gallery.watchVideo')}</span>
          </div>
        )}

        {/* Dots or Progress Indicator for Multi-Image Cards */}
        {hasMultipleImages && images.length <= 8 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-0.5 rounded-xl bg-navy/65 backdrop-blur-sm z-[3]">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to photo ${idx + 1}`}
                onClick={(e) => handleDotClick(e, idx)}
                className={`h-[5px] rounded-[3px] p-0 border-0 cursor-pointer transition-all duration-200 ${idx === currentImageIndex ? 'w-4 bg-orange-accent' : 'w-1.5 bg-white/45'}`}
              />
            ))}
          </div>
        )}

        {/* Progress Bar for Cards with > 8 images */}
        {hasMultipleImages && images.length > 8 && (
          <div className="absolute bottom-0 left-0 right-0 h-[3.5px] bg-white/25 z-[3]">
            <div
              className="h-full bg-orange-accent transition-[width] duration-300 ease-out"
              style={{ width: `${((currentImageIndex + 1) / images.length) * 100}%` }}
            />
          </div>
        )}
      </div>

      {/* Card Content Details */}
      <div className="p-5 sm:p-6 pb-5 flex-1 flex flex-col min-w-0">
        <h3 className="font-heading text-xl font-bold text-navy mb-2 leading-tight break-words">
          {displayTitle}
        </h3>

        {/* Current Image Caption Sub-label if specific */}
        {hasSpecificCaption && (
          <div className="inline-flex items-center gap-1.5 mb-3 px-3 py-1 rounded-lg bg-orange-subtle text-navy font-mono text-sm font-semibold max-w-full min-w-0">
            <ImageIcon size={13} className="text-orange-accent shrink-0" />
            <span className="truncate">{currentDetail.caption}</span>
          </div>
        )}

        <p className="font-body text-base leading-relaxed text-navy mb-5 flex-1 line-clamp-3 break-words">
          {displayDesc}
        </p>

        {/* Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3.5 border-t border-warm-neutral font-mono text-sm text-navy font-medium">
          <span className="flex items-center gap-1.5 min-w-0 flex-1">
            <MapPin size={15} className="text-orange-accent shrink-0" />
            <span className="break-words leading-snug">{displayLocation}</span>
          </span>
          <span className="flex items-center gap-1.5 shrink-0">
            <Calendar size={15} className="text-orange-accent" />
            {displayDate}
          </span>
        </div>
      </div>
    </div>
  );
};
