import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  X,
} from 'lucide-react';
import { birthdayContent } from '../data/birthdayContent';
import FloatingHearts from './FloatingHearts';

function PhotoCard({ photo, index, onOpen }) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: (index % 4) * 0.08 }}
      className="group relative"
    >
      <button
        type="button"
        onClick={() => onOpen(index, hasError)}
        style={{ transform: `rotate(${photo.tilt}deg)` }}
        className="polaroid-frame relative block w-full cursor-pointer text-left transition-all duration-300 ease-out hover:z-10 hover:!rotate-0 hover:-translate-y-2 hover:shadow-[0_24px_50px_-14px_rgba(139,21,56,0.34)] focus-visible:z-10 focus-visible:!rotate-0"
      >
        {/* Washi tape */}
        <span aria-hidden="true" className="washi-tape" />

        {/* Photo / Graceful Placeholder */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#FFE0E8] via-[#FFF0F3] to-[#F8DCC5]/70">
          {!hasError ? (
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              decoding="async"
              onError={() => setHasError(true)}
              style={{ objectPosition: photo.objectPosition || 'center' }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#C9184A]/20 bg-white/75 shadow-sm">
                <Heart className="h-6 w-6 fill-[#FF4D8D]/25 text-[#C9184A]" />
              </div>
              <span className="mb-1 inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#8B1538]">
                <Camera className="h-3 w-3" />
                {photo.subCaption}
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#783349]">
                {birthdayContent.gallery.placeholderNote}
              </p>
            </div>
          )}

          {/* Subtle shimmer overlay on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4A0A20]/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>

        {/* Polaroid Caption */}
        <div className="mt-3.5 px-1 text-center">
          <p className="font-serif-bn text-[0.95rem] font-medium leading-snug text-[#6B1531] sm:text-base">
            {photo.caption}
          </p>
          <span className="mt-1 inline-block text-[11px] font-medium text-[#9D4A64]">
            {photo.subCaption}
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export default function PhotoGallery() {
  const { gallery } = birthdayContent;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [brokenIds, setBrokenIds] = useState(() => new Set());

  const openLightbox = (idx, isBroken) => {
    if (isBroken) {
      setBrokenIds((prev) => new Set(prev).add(gallery.photos[idx].id));
    }
    setSelectedIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + gallery.photos.length) % gallery.photos.length
    );
  }, [gallery.photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % gallery.photos.length
    );
  }, [gallery.photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const currentPhoto =
    selectedIndex !== null ? gallery.photos[selectedIndex] : null;
  const isCurrentBroken =
    currentPhoto !== null && brokenIds.has(currentPhoto.id);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24"
      style={{
        background:
          'linear-gradient(180deg, #ffd8e4 0%, #fff0f3 22%, #fff8fa 65%, #ffe5ee 100%)',
      }}
    >
      <FloatingHearts
        variant="light"
        intensity="subtle"
        className="absolute inset-0 z-0"
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9184A]/20 bg-white/80 px-4 py-1 text-xs font-semibold text-[#8B1538] shadow-sm sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#FF4D8D]" />
            {gallery.eyebrow}
          </span>
          <h2 className="font-serif-bn mb-4 text-3xl font-bold sm:text-4xl md:text-[2.6rem]">
            <span className="text-romantic-gradient">
              {gallery.heading.replace(' ❤️', '')}
            </span>{' '}
            <span aria-hidden="true" className="inline-block">
              ❤️
            </span>
          </h2>
          <div className="space-y-2 text-[0.98rem] text-[#6B253B] sm:text-lg">
            {gallery.description.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-3 text-xs font-medium text-[#9D4A64] sm:text-sm">
            {gallery.zoomHint}
          </p>
        </motion.div>

        {/* Responsive Polaroid Scrapbook Grid */}
        <div className="grid grid-cols-1 gap-8 px-2 sm:grid-cols-2 sm:gap-9 sm:px-0 lg:grid-cols-4">
          {gallery.photos.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              index={index}
              onOpen={openLightbox}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E0514]/86 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={currentPhoto.caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[1.75rem] bg-[#FFF8F6] p-4 shadow-2xl sm:p-5"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={gallery.closeLabel}
                className="absolute -top-3 -right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F8DCC5]/80 bg-[#8B1538] text-white shadow-lg transition-transform hover:scale-105"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image or Placeholder */}
              <div className="relative flex aspect-[4/5] max-h-[65vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFE0E8] via-[#FFF0F3] to-[#F8DCC5]/80">
                {!isCurrentBroken ? (
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.caption}
                    onError={() =>
                      setBrokenIds((prev) => new Set(prev).add(currentPhoto.id))
                    }
                    className="h-full w-full object-contain bg-[#FFF0F3]"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center">
                    <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-[#C9184A]/20 bg-white/80 shadow-md">
                      <Heart className="h-9 w-9 fill-[#FF4D8D]/30 text-[#C9184A]" />
                    </div>
                    <h3 className="font-serif-bn mb-2 text-xl font-bold text-[#8B1538]">
                      {gallery.placeholderTitle}
                    </h3>
                    <p className="max-w-xs text-sm text-[#783349]">
                      {gallery.placeholderNote}
                    </p>
                  </div>
                )}
              </div>

              {/* Caption & Controls */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={gallery.prevLabel}
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C9184A]/20 bg-white text-[#8B1538] shadow-sm transition hover:bg-[#FFE0E8]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="text-center">
                  <p className="font-serif-bn text-base font-semibold text-[#6B1531] sm:text-lg">
                    {currentPhoto.caption}
                  </p>
                  <span className="text-xs text-[#9D4A64]">
                    {currentPhoto.subCaption}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label={gallery.nextLabel}
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C9184A]/20 bg-white text-[#8B1538] shadow-sm transition hover:bg-[#FFE0E8]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
