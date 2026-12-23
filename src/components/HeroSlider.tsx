import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, HERO_SLIDES } from '../data/queRemovalData';
import { SafeImage } from './SafeImage';

interface HeroSliderProps {
  onSelectServiceQuote: (serviceTitle: string) => void;
}

const SLIDE_DURATION_MS = 6500;

export function HeroSlider({ onSelectServiceQuote }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = window.setInterval(goToNext, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, goToNext, activeIndex]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') goToNext();
    if (event.key === 'ArrowLeft') goToPrev();
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      aria-label="Featured removal services slider"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[#233340]"
    >
      <div className="relative h-[560px] sm:h-[600px] lg:h-[650px] w-full overflow-hidden">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div
                key={`${slide.id}-${isActive ? 'active' : 'idle'}`}
                className={`h-full w-full ${
                  isActive && !isPaused && !reducedMotion ? 'animate-ken-burns' : 'scale-[1.02]'
                }`}
              >
                <SafeImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  fallbackTitle={slide.headline}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className={`h-full w-full object-cover ${slide.imagePosition ?? 'object-center'}`}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#1e2d3a]/92 via-[#2b3f4f]/68 to-[#233340]/28" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e2d3a]/82 via-transparent to-[#1e2d3a]/20" />
            </div>
          );
        })}

        <div className="relative z-20 mx-auto flex h-full max-w-[1280px] flex-col justify-between px-6 py-10 lg:px-8 lg:py-14">
          <div className="flex-1 flex items-center">
            <div key={currentSlide.id} className="max-w-2xl animate-hero-text">
              <p className="text-[13px] font-medium tracking-wide text-[#a8d0ec] mb-4">
                {currentSlide.kicker}
              </p>

              <h1
                className="font-bold tracking-tight text-white leading-[1.08] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 4.3vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                {currentSlide.headline}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.6] text-slate-200 max-w-xl mb-8">
                {currentSlide.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectServiceQuote(currentSlide.ctaService)}
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-[#205884] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#184468] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={COMPANY_INFO.phones[0].href}
                  className="inline-flex h-12 items-center px-2 text-sm font-medium text-white/95 hover:text-[#a8d0ec] underline underline-offset-4 decoration-white/40 hover:decoration-[#a8d0ec] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  Call {COMPANY_INFO.phones[0].display}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6 border-t border-white/15">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 flex-1 max-w-2xl">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to slide ${index + 1}: ${slide.headline}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7cb3dc]"
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span
                        className={`font-semibold tabular-nums transition-colors ${
                          isActive ? 'text-white' : 'text-slate-300/80 group-hover:text-white'
                        }`}
                      >
                        {slide.indexLabel}
                      </span>
                      <span className="sr-only">{slide.headline}</span>
                    </div>
                    <div className="relative h-[2px] w-full bg-white/25 overflow-hidden rounded-full">
                      {isActive && (
                        <span
                          key={`${slide.id}-${isPaused ? 'paused' : 'run'}-${activeIndex}`}
                          className={`absolute inset-0 bg-[#7cb3dc] ${
                            isPaused || reducedMotion ? '' : 'animate-slide-progress'
                          }`}
                        />
                      )}
                    </div>
                    <p
                      className={`mt-2 text-xs truncate transition-colors hidden sm:block ${
                        isActive ? 'text-white font-medium' : 'text-slate-300/75 group-hover:text-white'
                      }`}
                    >
                      {slide.ctaService.replace(' & ', ' / ')}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-white/5 text-white transition-colors hover:bg-[#205884] hover:border-[#205884] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7cb3dc]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-white/5 text-white transition-colors hover:bg-[#205884] hover:border-[#205884] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7cb3dc]"
              >
                {isPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-white/5 text-white transition-colors hover:bg-[#205884] hover:border-[#205884] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7cb3dc]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#f5f7f9] border-b border-[#dce3ea]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-[#dce3ea]">
            <div className="py-6 sm:pr-6">
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#205884] tabular-nums">
                Est. {COMPANY_INFO.established}
              </p>
              <p className="mt-1 text-[13px] text-[#4a5a68]">Family-run London removals</p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#205884] tabular-nums">
                {COMPANY_INFO.insurance.goodsInTransit}
              </p>
              <p className="mt-1 text-[13px] text-[#4a5a68]">Goods in transit insurance</p>
            </div>
            <div className="py-6 sm:px-6">
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#205884] tabular-nums">
                {COMPANY_INFO.insurance.publicLiability}
              </p>
              <p className="mt-1 text-[13px] text-[#4a5a68]">Public liability cover</p>
            </div>
            <div className="py-6 sm:pl-6">
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#205884]">
                NGRS &amp; RIOS
              </p>
              <p className="mt-1 text-[13px] text-[#4a5a68]">Guild member &amp; ombudsman scheme</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
