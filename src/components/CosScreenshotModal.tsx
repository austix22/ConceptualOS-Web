import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { COPY, SHOWCASE_SLIDES, type Language } from '../data/content';

interface CosScreenshotModalProps {
  activeIndex: number | null;
  language: Language;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function CosScreenshotModal({
  activeIndex,
  language,
  onClose,
  onSelectIndex,
}: CosScreenshotModalProps) {
  const isOpen = activeIndex !== null;
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isEntered, setIsEntered] = useState(false);

  const [prevActiveIndex, setPrevActiveIndex] = useState<number | null>(activeIndex);
  const [retainedIndex, setRetainedIndex] = useState<number>(activeIndex ?? 0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev' | null>(null);

  if (activeIndex !== prevActiveIndex) {
    if (activeIndex !== null && prevActiveIndex !== null) {
      const isWrapNext =
        prevActiveIndex === SHOWCASE_SLIDES.length - 1 && activeIndex === 0;
      const isWrapPrev =
        prevActiveIndex === 0 && activeIndex === SHOWCASE_SLIDES.length - 1;
      setSlideDir(
        isWrapNext || (!isWrapPrev && activeIndex > prevActiveIndex)
          ? 'next'
          : 'prev'
      );
    } else {
      setSlideDir(null);
    }
    if (activeIndex !== null) {
      setRetainedIndex(activeIndex);
    }
    setPrevActiveIndex(activeIndex);
  }

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsEntered(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    } else {
      setIsEntered(false);
      const timer = window.setTimeout(() => {
        setShouldRender(false);
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const displayedIndex = activeIndex ?? retainedIndex;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onSelectIndex((displayedIndex + 1) % SHOWCASE_SLIDES.length);
      } else if (event.key === 'ArrowLeft') {
        onSelectIndex((displayedIndex - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
      }
    };

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPaddingRight = root.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      root.style.paddingRight = `${scrollbarWidth}px`;
    }
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onSelectIndex, displayedIndex]);

  if (typeof document === 'undefined' || !shouldRender) return null;

  const slide = SHOWCASE_SLIDES[displayedIndex] ?? SHOWCASE_SLIDES[0];
  const t = COPY[language].showcase;
  const durationClass = isEntered ? 'duration-[280ms]' : 'duration-[240ms]';
  const slideAnimClass =
    slideDir === 'next' ? 'cos-slide-next' : slideDir === 'prev' ? 'cos-slide-prev' : '';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.title[language]}
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overscroll-contain bg-[#0B0F17]/78 transition-opacity ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
        isEntered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      onClick={onClose}
    >
      <div
        className={`w-full max-w-[min(1180px,calc((90vh-96px)*2.1667))] rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.45)] p-3 sm:p-4 transition-transform ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
          isEntered ? 'translate-y-0 scale-100' : 'translate-y-2 scale-[0.97]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 sm:gap-4 pb-3 px-1">
          <div key={`modal-caption-${displayedIndex}`} className="min-w-0 cos-caption-morph">
            <h2 className="text-[18px] sm:text-[21px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
              {slide.title[language]}
            </h2>
            <p className="text-[14.5px] sm:text-[16px] font-medium text-[#334155] dark:text-[#CBD5E1] truncate">
              {slide.subtitle[language]}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[15px] sm:text-[16px] font-extrabold tabular-nums text-[#334155] dark:text-[#CBD5E1] mr-1">
              {String(displayedIndex + 1).padStart(2, '0')} / {String(SHOWCASE_SLIDES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeModal}
              className="cos-focus-ring inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#2B3447]"
            >
              <X className="w-4 h-4" strokeWidth={2.4} />
            </button>
          </div>
        </div>

        <div className="relative aspect-[3120/1440] w-full overflow-hidden rounded-[10px] bg-[#101216]">
          <img
            key={`modal-slide-${slide.id}`}
            src={slide.src}
            alt={slide.alt[language]}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover select-none ${slideAnimClass}`}
          />

          <button
            type="button"
            onClick={() =>
              onSelectIndex((displayedIndex - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length)
            }
            aria-label={t.prevSlide}
            className="cos-focus-ring absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-[8px] bg-[#FFFFFF]/90 dark:bg-[#181B21]/90 text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] shadow-md cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.3} />
          </button>

          <button
            type="button"
            onClick={() => onSelectIndex((displayedIndex + 1) % SHOWCASE_SLIDES.length)}
            aria-label={t.nextSlide}
            className="cos-focus-ring absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-[8px] bg-[#FFFFFF]/90 dark:bg-[#181B21]/90 text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] shadow-md cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.3} />
          </button>

          {/* Bottom slide indicator dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#101216]/75 border border-white/15">
            {SHOWCASE_SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={item.title[language]}
                className={`h-1.5 rounded-full transition-all duration-260 cursor-pointer ${
                  idx === displayedIndex
                    ? 'w-6 cos-gradient-bg'
                    : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
