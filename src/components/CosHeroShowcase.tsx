import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import { COPY, SHOWCASE_SLIDES, SOCIAL_LINKS, type Language } from '../data/content';
import { CosScreenshotModal } from './CosScreenshotModal';
import { CosStickerIcon } from './CosStickerIcon';

interface CosHeroShowcaseProps {
  language: Language;
}

const AUTO_ROTATE_MS = 4800;

function PlayStoreIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.52 1.52 0 0 1-.61-1.22V3.034c0-.49.233-.94.61-1.22Zm1.42-.674L16.584 7.77l-2.805 2.805L5.03 1.14Zm13.11 7.515l2.63 1.51c.86.494.86 1.176 0 1.67l-2.63 1.51-3.1-3.1 3.1-3.09ZM5.03 22.86l8.749-9.435 2.805 2.805L5.03 22.86Z" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

export function CosHeroShowcase({
  language,
}: CosHeroShowcaseProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [progressCycle, setProgressCycle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [canExpand, setCanExpand] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const update = () => {
      setCanExpand(mq.matches);
      if (!mq.matches) {
        setModalIndex(null);
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const heroCopy = COPY[language].hero;
  const showcaseCopy = COPY[language].showcase;
  const isEs = language === 'es';

  const isAutoActive = !isPaused && !isHovered && modalIndex === null;

  const goToSlide = useCallback(
    (targetIndex: number, explicitDir?: 'next' | 'prev') => {
      if (targetIndex === currentIndex) return;
      setSlideDir(explicitDir ?? (targetIndex > currentIndex ? 'next' : 'prev'));
      setCurrentIndex(targetIndex);
      setProgressCycle((c) => c + 1);
    },
    [currentIndex]
  );

  const handleNext = useCallback(() => {
    const next = (currentIndex + 1) % SHOWCASE_SLIDES.length;
    goToSlide(next, 'next');
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    const prev = (currentIndex - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length;
    goToSlide(prev, 'prev');
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    if (!isAutoActive) return;

    const timer = window.setTimeout(() => {
      handleNext();
    }, AUTO_ROTATE_MS);

    return () => window.clearTimeout(timer);
  }, [isAutoActive, currentIndex, progressCycle, handleNext]);

  const activeSlide = SHOWCASE_SLIDES[currentIndex];

  return (
    <section
      id="top"
      className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 pt-7 sm:pt-10 pb-12 sm:pb-16"
    >
      {/* Asymmetric Split Hero: Editorial Left Column + Interactive Showcase Right Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
        {/* LEFT: Editorial Left-Aligned Title, Description, Primary CTA & Quick COS Highlights */}
        <div className="lg:col-span-5 text-left">
          {/* Left-Framed Headline with Vertical Signature Gradient Accent Rule */}
          <div
            className="cos-hero-enter relative pl-4 sm:pl-5"
            style={{ animationDelay: '60ms' }}
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 bottom-1 w-[3.5px] rounded-full bg-gradient-to-b from-[#38BDF8] via-[#0EA5E9] to-[#7C6CF6]"
            />
            <h1
              className="text-[clamp(2.25rem,3.9vw,3.55rem)] font-extrabold tracking-tight leading-[1.08] text-[#182538] dark:text-[#F8FAFC]"
              style={{ textWrap: 'balance' }}
            >
              {heroCopy.headlineLead}
              <span className="cos-gradient-text">{heroCopy.headlineAccent}</span>
            </h1>

            <p className="mt-4 max-w-[46ch] text-[17.5px] sm:text-[19px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
              {heroCopy.description}
            </p>
          </div>

          {/* Primary Actions Above the Fold */}
          <div
            className="cos-hero-enter mt-6 flex flex-col min-[460px]:flex-row min-[460px]:flex-wrap items-stretch min-[460px]:items-center gap-3"
            style={{ animationDelay: '140ms' }}
          >
            <a
              href={SOCIAL_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="cos-focus-ring inline-flex items-center justify-center gap-2.5 h-[50px] sm:h-[52px] w-full min-[460px]:w-auto px-6 sm:px-7 rounded-[10px] cos-gradient-bg text-white text-[16px] sm:text-[16.5px] font-bold whitespace-nowrap shrink-0 shadow-[0_10px_26px_-6px_rgba(14,165,233,0.48)] transition-[transform,filter,box-shadow] duration-180 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span aria-hidden="true" className="cos-btn-sheen-track" />
              <PlayStoreIcon />
              <span>{heroCopy.downloadCta}</span>
            </a>

            <a
              href={SOCIAL_LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={heroCopy.discordAria}
              className="cos-focus-ring inline-flex items-center justify-center gap-2.5 h-[50px] sm:h-[52px] w-full min-[460px]:w-auto px-6 rounded-[10px] bg-[#EEF2FF] dark:bg-[#222642] text-[#4F46E5] dark:text-[#A5B4FC] border border-[#C7D2FE]/90 dark:border-[#6366F1]/35 shadow-[0_8px_20px_-8px_rgba(99,102,241,0.28)] dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] text-[15.5px] sm:text-[16px] font-bold whitespace-nowrap shrink-0 transition-[background-color,transform,box-shadow] duration-180 hover:-translate-y-0.5 hover:bg-[#E0E7FF] dark:hover:bg-[#2A2F52] active:scale-[0.98]"
            >
              <DiscordIcon />
              <span>{heroCopy.discordCta}</span>
            </a>
          </div>

          {/* Compact COS Highlights Strip with Official Stickers */}
          <div
            className="cos-hero-enter mt-6 pt-5 border-t border-[#E2E8F0]/80 dark:border-white/[0.12] flex flex-wrap items-center gap-x-6 gap-y-3"
            style={{ animationDelay: '220ms' }}
          >
            <div className="inline-flex items-center gap-2 text-[15.5px] sm:text-[16px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <CosStickerIcon id="gamepad" size={24} />
              <span>{isEs ? 'Mando nativo' : 'Native gamepad'}</span>
            </div>
            <div className="inline-flex items-center gap-2 text-[15.5px] sm:text-[16px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <CosStickerIcon id="achievements" size={24} />
              <span>RetroAchievements</span>
            </div>
            <div className="inline-flex items-center gap-2 text-[15.5px] sm:text-[16px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <CosStickerIcon id="scraper" size={24} />
              <span>Scraping</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Interactive App Showcase Frame (Immediate Screenshots, Exact 3120x1440 Ratio) */}
        <div
          className="cos-hero-enter lg:col-span-7 relative w-full"
          style={{ animationDelay: '160ms' }}
        >
          <div
            className="w-full rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_16px_42px_-12px_rgba(24,37,56,0.14),0_4px_14px_-4px_rgba(24,37,56,0.06)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.65)] p-2.5 sm:p-3.5 transition-transform duration-260"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative aspect-[3120/1440] w-full rounded-[10px] overflow-hidden bg-[#101216] group">
              <button
                type="button"
                disabled={!canExpand}
                onClick={() => {
                  if (canExpand) setModalIndex(currentIndex);
                }}
                aria-label={canExpand ? `${showcaseCopy.expandView}: ${activeSlide.title[language]}` : undefined}
                className={`relative block w-full h-full focus-visible:outline-none ${
                  canExpand ? 'cursor-zoom-in' : 'cursor-default pointer-events-none'
                }`}
              >
                {SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  const morphClass = isActive
                    ? slideDir === 'next'
                      ? 'cos-slide-next'
                      : 'cos-slide-prev'
                    : '';
                  return (
                    <div
                      key={isActive ? `${slide.id}-${progressCycle}` : slide.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 w-full h-full transition-opacity duration-[420ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                        isActive ? `opacity-100 z-10 ${morphClass}` : 'opacity-0 z-0'
                      }`}
                    >
                      {failedImages[slide.id] ? (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-r from-[#38BDF8]/20 via-[#0EA5E9]/20 to-[#7C6CF6]/20 text-white p-6">
                          <span className="text-[19px] font-extrabold">
                            {slide.title[language]}
                          </span>
                          <span className="text-[15px] text-white/80 mt-1">
                            {slide.subtitle[language]}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={slide.src}
                          alt={slide.alt[language]}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                          }
                          className="w-full h-full object-cover object-center select-none"
                        />
                      )}
                    </div>
                  );
                })}
              </button>

              {/* Left / Right Navigation Controls */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label={showcaseCopy.prevSlide}
                className="cos-focus-ring absolute left-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#FFFFFF]/90 dark:bg-[#181B21]/90 text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] shadow-sm backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-180 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label={showcaseCopy.nextSlide}
                className="cos-focus-ring absolute right-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#FFFFFF]/90 dark:bg-[#181B21]/90 text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] shadow-sm backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-180 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={2.2} />
              </button>

              {/* Auto-Rotation Gradient Progress Bar */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-[3px] bg-black/20 dark:bg-white/10 z-20"
              >
                <div
                  key={`progress-${currentIndex}-${progressCycle}-${isAutoActive ? 'run' : 'hold'}`}
                  className={`h-full w-full cos-gradient-bg ${
                    isAutoActive ? 'cos-progress-fill' : 'scale-x-0'
                  }`}
                  style={
                    isAutoActive
                      ? { animationDuration: `${AUTO_ROTATE_MS}ms` }
                      : undefined
                  }
                />
              </div>
            </div>

            {/* Active Caption & Controls Row */}
            <div className="mt-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div
                key={`slide-${currentIndex}`}
                className="min-w-0 cos-caption-morph"
              >
                <h2 className="text-[17.5px] sm:text-[19px] font-bold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                  {activeSlide.title[language]}
                </h2>
                <p className="text-[15px] sm:text-[16px] font-medium text-[#334155] dark:text-[#CBD5E1] mt-0.5 sm:truncate">
                  {activeSlide.subtitle[language]}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[14.5px] sm:text-[15px] font-extrabold tabular-nums text-[#334155] dark:text-[#CBD5E1] mr-0.5">
                  {String(currentIndex + 1).padStart(2, '0')}/
                  {String(SHOWCASE_SLIDES.length).padStart(2, '0')}
                </span>

                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? showcaseCopy.playAuto : showcaseCopy.pauseAuto}
                  title={isPaused ? showcaseCopy.playAuto : showcaseCopy.pauseAuto}
                  className="cos-focus-ring inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#E7ECF3] dark:bg-[#222938] text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] cursor-pointer transition-colors"
                >
                  {isPaused ? (
                    <Play className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={2.3} />
                  ) : (
                    <Pause className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={2.3} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (canExpand) setModalIndex(currentIndex);
                  }}
                  aria-label={showcaseCopy.expandView}
                  className="cos-focus-ring hidden sm:inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] text-[14.5px] sm:text-[15px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#2B3447]"
                >
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={2.3} />
                  <span>{showcaseCopy.expandView}</span>
                </button>
              </div>
            </div>

            {/* 4-Screenshot Selector Strip */}
            <div className="mt-3 pt-3 border-t border-[#E2E8F0] dark:border-white/[0.14] grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SHOWCASE_SLIDES.map((slide, idx) => {
                const isSelected = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    data-focused={isSelected ? 'true' : 'false'}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`cos-focus-ring group/thumb text-left rounded-[10px] p-1.5 transition-[background-color,transform] duration-180 active:scale-[0.98] cursor-pointer ${
                      isSelected
                        ? 'bg-[#E0F2FE]/70 dark:bg-[#222938] -translate-y-0.5'
                        : 'bg-[#E7ECF3]/75 dark:bg-[#101216]/75 hover:bg-[#E0F2FE]/40 dark:hover:bg-[#222938]/55 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="relative aspect-[3120/1440] w-full overflow-hidden rounded-[7px] bg-[#101216]">
                      <img
                        src={slide.src}
                        alt={slide.alt[language]}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className={`w-full h-full object-cover object-center select-none transition-[opacity,transform] duration-260 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                          isSelected
                            ? 'opacity-100 scale-[1.02]'
                            : 'opacity-80 group-hover/thumb:opacity-100 group-hover/thumb:scale-[1.04]'
                        }`}
                      />
                    </div>
                    <div className="mt-1.5 px-1 pb-0.5 flex items-center justify-between gap-1.5">
                      <span
                        className={`text-[14.5px] sm:text-[15px] truncate transition-colors duration-180 ${
                          isSelected
                            ? 'font-extrabold text-[#0284C7] dark:text-[#38BDF8]'
                            : 'font-semibold text-[#334155] dark:text-[#CBD5E1]'
                        }`}
                      >
                        {slide.title[language]}
                      </span>
                      <span
                        className={`text-[14px] tabular-nums shrink-0 ${
                          isSelected
                            ? 'font-extrabold text-[#0284C7] dark:text-[#38BDF8]'
                            : 'font-semibold text-[#334155]/70 dark:text-[#CBD5E1]/70'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Unified Modal Lightbox for Fullscreen Screenshot Preview */}
      <CosScreenshotModal
        activeIndex={canExpand ? modalIndex : null}
        language={language}
        onClose={() => setModalIndex(null)}
        onSelectIndex={(idx) => {
          setModalIndex(idx);
          goToSlide(idx);
        }}
      />
    </section>
  );
}
