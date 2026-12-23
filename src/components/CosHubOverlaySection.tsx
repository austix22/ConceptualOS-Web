import { useEffect, useState } from 'react';
import {
  Activity,
  Globe,
  Maximize2,
  NotebookPen,
  SlidersHorizontal,
  Trophy,
  X,
} from 'lucide-react';
import type { Language } from '../data/content';
import {
  COS_HUB_SCREENSHOT,
  HUB_FEATURES,
  SECTIONS_COPY,
  type HubFeatureId,
} from '../data/features';
import { CosReveal } from './CosReveal';

interface CosHubOverlaySectionProps {
  language: Language;
}

function HubFeatureIcon({ id }: { id: HubFeatureId }) {
  switch (id) {
    case 'quick-controls':
      return <SlidersHorizontal className="w-[18px] h-[18px]" strokeWidth={2.2} />;
    case 'live-ra':
      return <Trophy className="w-[18px] h-[18px]" strokeWidth={2.2} />;
    case 'web-search':
      return <Globe className="w-[18px] h-[18px]" strokeWidth={2.2} />;
    case 'notes-captures':
      return <NotebookPen className="w-[18px] h-[18px]" strokeWidth={2.2} />;
    case 'stats':
      return <Activity className="w-[18px] h-[18px]" strokeWidth={2.2} />;
  }
}

export function CosHubOverlaySection({ language }: CosHubOverlaySectionProps) {
  const ui = SECTIONS_COPY[language];
  const [selectedId, setSelectedId] = useState<HubFeatureId>('quick-controls');
  const [isGridHovered, setIsGridHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Subtle living spotlight stepping across the 5 COS HUB cards when not hovered
  useEffect(() => {
    if (isGridHovered || isModalOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const idx = HUB_FEATURES.findIndex((f) => f.id === current);
        return HUB_FEATURES[(idx + 1) % HUB_FEATURES.length].id;
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isGridHovered, isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen]);

  const modalDuration = isModalOpen ? 'duration-[320ms]' : 'duration-[260ms]';

  return (
    <section
      id="cos-hub"
      aria-labelledby="cos-hub-heading"
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14"
    >
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-11 sm:mb-12" />
      </CosReveal>

      {/* Asymmetric Split Header — Directional Left & Right Scroll Entrance */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 mb-8 sm:mb-9">
        <CosReveal variant="left" delay={0} className="max-w-[540px]">
          <p className="text-[13px] font-semibold text-[#0284C7] dark:text-[#38BDF8] mb-2">
            {ui.hubKicker}
          </p>
          <h2
            id="cos-hub-heading"
            className="text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold tracking-tight leading-[1.12] text-[#182538] dark:text-[#F8FAFC]"
            style={{ textWrap: 'balance' }}
          >
            <span className="cos-gradient-text">{ui.hubTitleAccent}</span>
            {ui.hubTitleTail}
          </h2>
        </CosReveal>

        <CosReveal variant="right" delay={120} className="lg:max-w-[460px]">
          <p className="text-[15px] sm:text-[16px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1] lg:text-right">
            {ui.hubDescription}
          </p>
        </CosReveal>
      </div>

      {/* Real COS HUB Screenshot Showcase Frame (exact 3120x1440 ratio) */}
      <CosReveal variant="scale" delay={80} duration={700}>
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 -inset-y-3 rounded-[24px] blur-3xl cos-gradient-bg cos-aurora-drift -z-10"
          />

          <div className="w-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_38px_-10px_rgba(24,37,56,0.12),0_4px_12px_-4px_rgba(24,37,56,0.05)] dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.6)] p-3 sm:p-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-label={language === 'es' ? 'Ampliar captura de COS HUB Overlay' : 'Expand COS HUB Overlay screenshot'}
              className="group relative block aspect-[3120/1440] w-full rounded-[10px] overflow-hidden bg-[#080A10] cursor-zoom-in focus-visible:outline-none"
            >
              {imageError ? (
                <div className="w-full h-full flex items-center justify-center text-white text-[16px] font-bold">
                  COS HUB Overlay
                </div>
              ) : (
                <img
                  src={COS_HUB_SCREENSHOT}
                  alt={ui.hubScreenshotAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center select-none transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.018]"
                />
              )}

              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] bg-[#1E2638]/85 text-[#F8FAFC] border border-white/[0.16] text-[12px] font-bold backdrop-blur-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-180">
                <Maximize2 className="w-3.5 h-3.5 text-[#38BDF8]" strokeWidth={2.3} />
                <span>{language === 'es' ? 'Ampliar' : 'Expand'}</span>
              </span>
            </button>

            {/* Subtle Unboxed Metadata Row */}
            <div className="mt-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[12.5px] font-medium text-[#334155] dark:text-[#CBD5E1]">
              <span className="font-bold text-[#182538] dark:text-[#F8FAFC]">
                {ui.hubCaptionLeft}
              </span>
              <span>{ui.hubCaptionRight}</span>
            </div>
          </div>
        </div>
      </CosReveal>

      {/* 5 Key COS HUB Capabilities — Staggered 1-by-1 Balanced 3 + 2 Bento Grid */}
      <div
        className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5"
        onMouseEnter={() => setIsGridHovered(true)}
        onMouseLeave={() => setIsGridHovered(false)}
      >
        {HUB_FEATURES.map((feat, idx) => {
          const isFocused = selectedId === feat.id;
          const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
          return (
            <CosReveal
              key={feat.id}
              variant="up"
              delay={idx * 95}
              className={`${spanClass} h-full`}
            >
              <button
                type="button"
                onClick={() => setSelectedId(feat.id)}
                onMouseEnter={() => setSelectedId(feat.id)}
                data-focused={isFocused ? 'true' : 'false'}
                className="cos-focus-ring w-full h-full text-left rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_6px_20px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] p-5 transition-[transform,background-color,border-color,color,box-shadow] duration-220 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <span
                    className={`w-9 h-9 rounded-[9px] inline-flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-220 ${
                      isFocused
                        ? 'bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] scale-[1.06]'
                        : 'bg-[#F2F4F8] dark:bg-[#0D101D]/75 text-[#334155] dark:text-[#CBD5E1]'
                    }`}
                  >
                    <HubFeatureIcon id={feat.id} />
                  </span>

                  <h3
                    className={`text-[15.5px] leading-snug transition-colors duration-180 ${
                      isFocused
                        ? 'font-extrabold text-[#0284C7] dark:text-[#38BDF8]'
                        : 'font-bold text-[#182538] dark:text-[#F8FAFC]'
                    }`}
                  >
                    {feat.title[language]}
                  </h3>
                </div>

                <p className="text-[13.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
                  {feat.description[language]}
                </p>
              </button>
            </CosReveal>
          );
        })}
      </div>

      {/* Unified COS Launcher Modal (320ms open / 260ms close, scale on card only) */}
      <div
        role="dialog"
        aria-modal={isModalOpen}
        aria-hidden={!isModalOpen}
        aria-label="COS HUB Overlay"
        onClick={() => setIsModalOpen(false)}
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-[opacity,backdrop-filter] ease-[cubic-bezier(0.4,0,0.2,1)] ${modalDuration} ${
          isModalOpen
            ? 'opacity-100 backdrop-blur-md bg-[#0D101D]/65 pointer-events-auto'
            : 'opacity-0 backdrop-blur-none bg-[#0D101D]/0 pointer-events-none'
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-[1220px] rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.5)] p-3 sm:p-4 transition-[transform,opacity] ease-[cubic-bezier(0.4,0,0.2,1)] ${modalDuration} ${
            isModalOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'
          }`}
        >
          <div className="flex items-center justify-between gap-4 pb-3 px-1">
            <div>
              <h3 className="text-[18px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                COS HUB Overlay
              </h3>
              <p className="text-[13px] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {ui.hubCaptionLeft}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label={language === 'es' ? 'Cerrar vista ampliada' : 'Close expanded view'}
              className="cos-focus-ring inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
            >
              <X className="w-4 h-4" strokeWidth={2.4} />
            </button>
          </div>
          <div className="aspect-[3120/1440] w-full overflow-hidden rounded-[10px] bg-[#080A10]">
            <img
              src={COS_HUB_SCREENSHOT}
              alt={ui.hubScreenshotAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
