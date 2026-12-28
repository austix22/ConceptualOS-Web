import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { COPY, SHOWCASE_SLIDES, SOCIAL_LINKS, type Language } from '../data/content';
import type { InfoModalTab } from '../data/info';
import { CosBootSequence } from './CosBootSequence';
import { CosScreenshotModal } from './CosScreenshotModal';
import { CosStickerIcon } from './CosStickerIcon';

interface CosHeroShowcaseProps {
  language: Language;
  onOpenInfoModal: (tab: InfoModalTab) => void;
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

export function CosHeroShowcase({
  language,
  onOpenInfoModal,
}: CosHeroShowcaseProps) {
  const [stageMode, setStageMode] = useState<'intro' | 'screenshots'>('intro');
  const [bootKey, setBootKey] = useState(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [progressCycle, setProgressCycle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const heroCopy = COPY[language].hero;
  const showcaseCopy = COPY[language].showcase;
  const introCopy = COPY[language].intro;
  const isEs = language === 'es';

  const isIntro = stageMode === 'intro';
  const isAutoActive =
    stageMode === 'screenshots' && !isPaused && !isHovered && modalIndex === null;

  const finishIntroToSlide = useCallback((targetIndex = 0) => {
    setCurrentIndex(targetIndex);
    setProgressCycle((c) => c + 1);
    setStageMode('screenshots');
  }, []);

  const handleIntroComplete = useCallback(() => {
    finishIntroToSlide(0);
  }, [finishIntroToSlide]);

  const replayIntro = useCallback(() => {
    setModalIndex(null);
    setBootKey((k) => k + 1);
    setStageMode('intro');
  }, []);

  const goToSlide = useCallback(
    (targetIndex: number, explicitDir?: 'next' | 'prev') => {
      if (stageMode === 'intro') {
        setSlideDir('next');
        finishIntroToSlide(targetIndex);
        return;
      }
      if (targetIndex === currentIndex) return;
      setSlideDir(explicitDir ?? (targetIndex > currentIndex ? 'next' : 'prev'));
      setCurrentIndex(targetIndex);
      setProgressCycle((c) => c + 1);
    },
    [stageMode, currentIndex, finishIntroToSlide]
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
      className="relative z-10 w-full max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-11 pb-12 sm:pb-16"
    >
      {/* Asymmetric Split Hero: Editorial Left Column + Interactive Showcase Right Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* LEFT: Editorial Left-Aligned Title, Description, CTAs & Quick COS Highlights */}
        <div className="lg:col-span-5 text-left">
          {/* Status Kicker Pill */}
          <div
            className="cos-hero-enter inline-flex items-center gap-2 h-8 px-3 rounded-full bg-[#FFFFFF]/88 dark:bg-[#1E2638]/88 border border-[#E2E8F0] dark:border-white/[0.14] shadow-xs mb-4"
            style={{ animationDelay: '30ms' }}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0EA5E9] opacity-65" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0EA5E9]" />
            </span>
            <span className="text-[12px] font-bold tracking-normal text-[#0284C7] dark:text-[#38BDF8]">
              {heroCopy.kicker}
            </span>
          </div>

          {/* Left-Framed Headline with Signature Gradient Accent Rule */}
          <div
            className="cos-hero-enter relative pl-4 sm:pl-5"
            style={{ animationDelay: '100ms' }}
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-1 bottom-1 w-[3.5px] rounded-full bg-gradient-to-b from-[#0EA5E9] via-[#7C6CF6] to-[#38BDF8]"
            />
            <h1
              className="text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold tracking-tight leading-[1.08] text-[#182538] dark:text-[#F8FAFC]"
              style={{ textWrap: 'balance' }}
            >
              {heroCopy.headlineLead}
              <span className="cos-gradient-text">{heroCopy.headlineAccent}</span>
            </h1>

            <p className="mt-3.5 max-w-[44ch] text-[15px] sm:text-[16px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
              {heroCopy.description}
            </p>
          </div>

          {/* Primary Actions Above the Fold */}
          <div
            className="cos-hero-enter mt-6 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '180ms' }}
          >
            <a
              href={SOCIAL_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="cos-focus-ring cos-btn-sheen inline-flex items-center justify-center gap-2.5 h-10.5 px-5 rounded-[9px] bg-[#0284C7] dark:bg-[#0EA5E9] text-white text-[13.5px] font-bold whitespace-nowrap shrink-0 shadow-[0_10px_24px_-6px_rgba(2,132,199,0.48)] transition-[background-color,transform,box-shadow] duration-180 hover:-translate-y-0.5 active:scale-[0.98] hover:bg-[#0369A1] dark:hover:bg-[#38BDF8]"
            >
              <PlayStoreIcon />
              <span>{heroCopy.downloadCta}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenInfoModal('about')}
              className="cos-focus-ring inline-flex items-center justify-center gap-2 h-10.5 px-4 rounded-[9px] bg-[#FFFFFF]/90 dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] border border-[#E2E8F0] dark:border-white/[0.14] text-[13.5px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,transform] duration-180 hover:-translate-y-0.5 active:scale-[0.98] hover:bg-[#E0F2FE] dark:hover:bg-[#31405C]"
            >
              <Info className="w-4 h-4" strokeWidth={2.3} />
              <span>{heroCopy.infoCta}</span>
            </button>
          </div>

          {/* Compact COS Highlights Strip with Official Stickers */}
          <div
            className="cos-hero-enter mt-6 pt-5 border-t border-[#E2E8F0]/80 dark:border-white/[0.12] flex flex-wrap items-center gap-x-5 gap-y-2.5"
            style={{ animationDelay: '250ms' }}
          >
            <div className="inline-flex items-center gap-2 text-[12.5px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <CosStickerIcon id="gamepad" size={22} />
              <span>{isEs ? 'Mando nativo' : 'Native gamepad'}</span>
            </div>
            <div className="inline-flex items-center gap-2 text-[12.5px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <CosStickerIcon id="achievements" size={22} />
              <span>RetroAchievements</span>
            </div>
            <div className="inline-flex items-center gap-2 text-[12.5px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <CosStickerIcon id="scraper" size={22} />
              <span>{isEs ? 'Scraping HD' : 'HD Scraping'}</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Interactive App Showcase Frame (Exact 3120x1440 Ratio) */}
        <div
          className="cos-hero-enter lg:col-span-7 relative w-full"
          style={{ animationDelay: '160ms' }}
        >
          {/* Subtle breathing Aurora ambient halo behind showcase */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-5 -inset-y-4 rounded-[28px] blur-3xl cos-gradient-bg cos-aurora-drift -z-10"
          />

          <div
            className="w-full rounded-[15px] bg-[#FFFFFF]/95 dark:bg-[#1E2638]/95 border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_16px_42px_-12px_rgba(24,37,56,0.14),0_4px_14px_-4px_rgba(24,37,56,0.06)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.65)] p-2.5 sm:p-3.5 transition-[colors,transform] duration-260 backdrop-blur-sm"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div
              className={`relative w-full rounded-[10px] overflow-hidden bg-[#0D101D] group ${
                isIntro
                  ? 'min-h-[228px] sm:min-h-0 sm:aspect-[3120/1440]'
                  : 'aspect-[3120/1440]'
              }`}
            >
              {/* LAYER A: Screenshots — Official Directional Morph In */}
              <div
                className={`absolute inset-0 transition-[opacity,transform] duration-[320ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isIntro
                    ? 'opacity-0 translate-x-[6%] scale-[0.96] pointer-events-none'
                    : 'opacity-100 translate-x-0 scale-100 pointer-events-auto'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setModalIndex(currentIndex)}
                  aria-label={`${showcaseCopy.expandView}: ${activeSlide.title[language]}`}
                  className="relative block w-full h-full cursor-zoom-in focus-visible:outline-none"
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
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0EA5E9]/20 via-[#7C6CF6]/20 to-[#38BDF8]/20 text-white p-6">
                            <span className="text-[18px] font-extrabold">
                              {slide.title[language]}
                            </span>
                            <span className="text-[13.5px] text-white/80 mt-1">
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
                  className="cos-focus-ring absolute left-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#FFFFFF]/90 dark:bg-[#1E2638]/90 text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] shadow-sm backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-180 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={2.2} />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={showcaseCopy.nextSlide}
                  className="cos-focus-ring absolute right-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#FFFFFF]/90 dark:bg-[#1E2638]/90 text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] shadow-sm backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-180 cursor-pointer"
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

              {/* LAYER B: Animated "Bienvenido" Card */}
              <div
                aria-hidden={!isIntro}
                className={`absolute inset-0 z-30 transition-[opacity,transform,filter] duration-[260ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isIntro
                    ? 'opacity-100 scale-100 translate-x-0 blur-0 pointer-events-auto'
                    : 'opacity-0 scale-[0.96] -translate-x-[5%] blur-[2px] pointer-events-none'
                }`}
              >
                <CosBootSequence
                  key={bootKey}
                  language={language}
                  active={isIntro}
                  onComplete={handleIntroComplete}
                />
              </div>
            </div>

            {/* Active Caption & Controls Row */}
            <div className="mt-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div
                key={isIntro ? 'intro-welcome' : `slide-${currentIndex}`}
                className="min-w-0 cos-caption-morph"
              >
                <h2 className="text-[14.5px] font-bold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                  {isIntro ? introCopy.welcomeTitle : activeSlide.title[language]}
                </h2>
                <p className="text-[12.5px] font-medium text-[#334155] dark:text-[#CBD5E1] mt-0.5 truncate">
                  {isIntro ? activeSlide.title[language] : activeSlide.subtitle[language]}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {isIntro ? (
                  <button
                    type="button"
                    onClick={() => finishIntroToSlide(0)}
                    className="cos-focus-ring inline-flex items-center justify-center h-8 px-3 rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] text-[12.5px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
                  >
                    {introCopy.skipIntro}
                  </button>
                ) : (
                  <>
                    <span className="text-[12px] font-extrabold tabular-nums text-[#334155] dark:text-[#CBD5E1] mr-1">
                      {String(currentIndex + 1).padStart(2, '0')}/
                      {String(SHOWCASE_SLIDES.length).padStart(2, '0')}
                    </span>

                    <button
                      type="button"
                      onClick={replayIntro}
                      aria-label={showcaseCopy.replayIntroAria}
                      title={showcaseCopy.replayIntroAria}
                      className="cos-focus-ring inline-flex items-center justify-center h-8 w-8 rounded-[8px] bg-[#F2F4F8] dark:bg-[#28344B] text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={2.3} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      aria-label={isPaused ? showcaseCopy.playAuto : showcaseCopy.pauseAuto}
                      title={isPaused ? showcaseCopy.playAuto : showcaseCopy.pauseAuto}
                      className="cos-focus-ring inline-flex items-center justify-center h-8 w-8 rounded-[8px] bg-[#F2F4F8] dark:bg-[#28344B] text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] cursor-pointer transition-colors"
                    >
                      {isPaused ? (
                        <Play className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={2.3} />
                      ) : (
                        <Pause className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={2.3} />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setModalIndex(currentIndex)}
                      aria-label={showcaseCopy.expandView}
                      className="cos-focus-ring inline-flex items-center justify-center gap-1.5 h-8 px-3 rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] text-[12.5px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" strokeWidth={2.3} />
                      <span>{showcaseCopy.expandView}</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* 4-Screenshot Selector Strip */}
            <div className="mt-3 pt-3 border-t border-[#E2E8F0] dark:border-white/[0.14] grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SHOWCASE_SLIDES.map((slide, idx) => {
                const isSelected = !isIntro && idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    data-focused={isSelected ? 'true' : 'false'}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`cos-focus-ring group/thumb text-left rounded-[9px] p-1 transition-[background-color,transform] duration-180 active:scale-[0.98] cursor-pointer ${
                      isSelected
                        ? 'bg-[#E0F2FE]/65 dark:bg-[#28344B]/85 -translate-y-0.5'
                        : 'bg-[#F2F4F8]/80 dark:bg-[#0D101D]/60 hover:bg-[#E0F2FE]/35 dark:hover:bg-[#28344B]/45 hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="relative aspect-[3120/1440] w-full overflow-hidden rounded-[6px] bg-[#0D101D]">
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
                        className={`text-[11.5px] truncate transition-colors duration-180 ${
                          isSelected
                            ? 'font-extrabold text-[#0284C7] dark:text-[#38BDF8]'
                            : 'font-semibold text-[#334155] dark:text-[#CBD5E1]'
                        }`}
                      >
                        {slide.title[language]}
                      </span>
                      <span
                        className={`text-[11px] tabular-nums shrink-0 ${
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
        activeIndex={modalIndex}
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
