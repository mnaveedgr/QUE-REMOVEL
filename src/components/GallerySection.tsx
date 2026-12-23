import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { COMPANY_INFO, GALLERY_PHOTOS } from '../data/queRemovalData';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(320, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showNextPhoto = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
  }, []);

  const showPrevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowRight') showNextPhoto();
      if (event.key === 'ArrowLeft') showPrevPhoto();
    };
    window.addEventListener('keydown', handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [lightboxIndex, closeLightbox, showNextPhoto, showPrevPhoto]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <section id="gallery" className="reveal-section bg-[#f5f7f9] py-20 lg:py-24 border-y border-[#dce3ea]">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#205884] mb-2">
              In Action · Move Gallery
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#205884] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Inside a well-prepared London move
            </h2>
            <p className="mt-3 text-base leading-[1.6] text-[#4a5a68]">
              Explore representative scenes from house moves, office crate transitions, packing,
              assembly, and piano handling—or browse live job photos on our official Facebook page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.facebookPhotosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-[#205884] bg-white px-4 text-sm font-semibold text-[#205884] transition-colors hover:bg-[#205884] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#205884]"
            >
              <span>Facebook Photo Album</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                aria-label="Scroll gallery left"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#dce3ea] bg-white text-[#344858] transition-colors hover:border-[#205884] hover:text-[#205884] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#205884]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Scroll gallery right"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#dce3ea] bg-white text-[#344858] transition-colors hover:border-[#205884] hover:text-[#205884] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#205884]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'thin' }}
        >
          {GALLERY_PHOTOS.map((photo, index) => (
            <figure
              key={photo.id}
              className="group snap-start shrink-0 w-[85vw] sm:w-[420px] lg:w-[400px] overflow-hidden rounded-xl border border-[#dce3ea] bg-white"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open photo: ${photo.title}`}
                className="relative block h-64 w-full overflow-hidden bg-[#233340] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#205884]"
              >
                <SafeImage
                  src={photo.image}
                  alt={photo.imageAlt}
                  fallbackTitle={photo.title}
                  className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                    photo.imagePosition ?? 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-[#233340]/0 transition-colors duration-200 group-hover:bg-[#233340]/30 flex items-center justify-center">
                  <span className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/95 text-[#205884] shadow-sm">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
              <figcaption className="p-5">
                <p className="text-xs text-[#4a5a68] mb-1.5">{photo.category}</p>
                <h3 className="text-base font-bold text-[#344858] mb-1">{photo.title}</h3>
                <p className="text-sm leading-relaxed text-[#4a5a68]">{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-4 text-xs text-[#4a5a68]">
          View recent customer move photography directly at{' '}
          <a
            href={COMPANY_INFO.facebookPhotosUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#205884] underline underline-offset-4 hover:text-[#184468]"
          >
            facebook.com/queremoval/photos
          </a>
          .
        </p>
      </div>

      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2d3a]/92 p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#233340]/85 text-white transition-colors hover:bg-[#205884] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7cb3dc]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative h-[56vh] max-h-[560px] w-full bg-[#233340]">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.imageAlt}
                fallbackTitle={activePhoto.title}
                loading="eager"
                className={`h-full w-full object-cover ${
                  activePhoto.imagePosition ?? 'object-center'
                }`}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 bg-white">
              <div>
                <p className="text-xs text-[#4a5a68] mb-1">
                  <span className="font-semibold text-[#205884] tabular-nums">
                    {String(lightboxIndex + 1).padStart(2, '0')} / {String(GALLERY_PHOTOS.length).padStart(2, '0')}
                  </span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activePhoto.category}</span>
                </p>
                <h3 className="text-lg font-bold text-[#344858]">{activePhoto.title}</h3>
                <p className="text-sm text-[#4a5a68] mt-1">{activePhoto.caption}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrevPhoto}
                  aria-label="Previous photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#dce3ea] text-[#344858] hover:border-[#205884] hover:text-[#205884] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNextPhoto}
                  aria-label="Next photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#dce3ea] text-[#344858] hover:border-[#205884] hover:text-[#205884] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
