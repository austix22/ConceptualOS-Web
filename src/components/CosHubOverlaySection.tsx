import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Activity,
  Gamepad2,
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
import { CosStickerIcon } from './CosStickerIcon';

interface CosHubOverlaySectionProps {
  language: Language;
}

function HubFeatureIcon({ id }: { id: HubFeatureId }) {
  switch (id) {
    case 'quick-controls':
      return <SlidersHorizontal className="w-4 h-4" strokeWidth={2.2} />;
    case 'live-ra':
      return <Trophy className="w-4 h-4" strokeWidth={2.2} />;
    case 'guides':
      return <Globe className="w-4 h-4" strokeWidth={2.2} />;
    case 'notes-captures':
      return <NotebookPen className="w-4 h-4" strokeWidth={2.2} />;
    case 'gamepads':
      return <Gamepad2 className="w-4 h-4" strokeWidth={2.2} />;
    case 'stats':
      return <Activity className="w-4 h-4" strokeWidth={2.2} />;
  }
}

export function CosHubOverlaySection({ language }: CosHubOverlaySectionProps) {
  const ui = SECTIONS_COPY[language];
  const [selectedId, setSelectedId] = useState<HubFeatureId>('quick-controls');
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (isUserInteracting || isModalOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const idx = HUB_FEATURES.findIndex((f) => f.id === current);
        return HUB_FEATURES[(idx + 1) % HUB_FEATURES.length].id;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isUserInteracting, isModalOpen]);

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

  const activeFeature =
    HUB_FEATURES.find((f) => f.id === selectedId) ?? HUB_FEATURES[0];
  const modalDuration = isModalOpen ? 'duration-[320ms]' : 'duration-[260ms]';

  return (
    <section
      id="cos-hub"
      aria-labelledby="cos-hub-heading"
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14"
    >
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-10 sm:mb-12" />
      </CosReveal>

      {/* Split Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 mb-7 sm:mb-8">
        <CosReveal variant="left" delay={0} className="max-w-[540px]">
          <div className="inline-flex items-center gap-2.5 mb-2">
            <CosStickerIcon id="overlay" size={28} />
            <span className="text-[15px] sm:text-[16px] font-extrabold tracking-tight text-[#0284C7] dark:text-[#38BDF8]">
              {ui.hubKicker}
            </span>
          </div>
          <h2
            id="cos-hub-heading"
            className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold tracking-tight leading-[1.12] text-[#182538] dark:text-[#F8FAFC]"
            style={{ textWrap: 'balance' }}
          >
            <span className="cos-gradient-text">{ui.hubTitleAccent}</span>
            {ui.hubTitleTail}
          </h2>
        </CosReveal>

        <CosReveal variant="right" delay={100} className="lg:max-w-[460px]">
          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1] lg:text-right">
            {ui.hubDescription}
          </p>
        </CosReveal>
      </div>

      {/* Real COS HUB Screenshot Showcase Frame */}
      <CosReveal variant="scale" delay={80} duration={700}>
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 -inset-y-3 rounded-[24px] blur-3xl cos-gradient-bg cos-aurora-drift -z-10"
          />

          <div className="w-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_38px_-10px_rgba(24,37,56,0.12)] dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.6)] p-3 sm:p-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-label={language === 'es' ? 'Ampliar captura de COS HUB' : 'Expand COS HUB screenshot'}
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

            <div className="mt-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[12.5px] font-medium text-[#334155] dark:text-[#CBD5E1]">
              <span className="font-bold text-[#182538] dark:text-[#F8FAFC]">
                {ui.hubCaptionLeft}
              </span>
              <span>{ui.hubCaptionRight}</span>
            </div>
          </div>
        </div>
      </CosReveal>

      {/* Compact Interactive Tool Switcher (6 real COS HUB sections, zero vertical bloat) */}
      <CosReveal variant="up" delay={140}>
        <div
          className="mt-6 rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_10px_28px_-10px_rgba(24,37,56,0.09)] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.48)] p-4 sm:p-5"
          onMouseEnter={() => setIsUserInteracting(true)}
          onMouseLeave={() => setIsUserInteracting(false)}
        >
          {/* 6 Interactive Tab Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {HUB_FEATURES.map((feat) => {
              const isFocused = selectedId === feat.id;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => setSelectedId(feat.id)}
                  onMouseEnter={() => setSelectedId(feat.id)}
                  data-focused={isFocused ? 'true' : 'false'}
                  className={`cos-focus-ring relative inline-flex items-center gap-2 h-9 px-3.5 rounded-[9px] text-[13px] transition-[background-color,color,transform] duration-180 active:scale-[0.98] cursor-pointer focus-visible:outline-none ${
                    isFocused
                      ? 'bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] font-extrabold'
                      : 'bg-[#F2F4F8] dark:bg-[#0D101D]/70 text-[#334155] dark:text-[#CBD5E1] font-semibold hover:text-[#182538] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <HubFeatureIcon id={feat.id} />
                  <span>{feat.title[language]}</span>
                </button>
              );
            })}
          </div>

          {/* Active Feature Detail Strip */}
          <div
            key={activeFeature.id}
            className="cos-caption-morph mt-4 pt-4 border-t border-[#E2E8F0] dark:border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start sm:items-center gap-3">
              <span className="w-10 h-10 rounded-[10px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] border border-[#BAE6FD]/70 dark:border-white/[0.12] inline-flex items-center justify-center shrink-0">
                <HubFeatureIcon id={activeFeature.id} />
              </span>
              <div>
                <h3 className="text-[15.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                  {activeFeature.title[language]}
                </h3>
                <p className="text-[13.5px] leading-[1.55] font-medium text-[#334155] dark:text-[#CBD5E1] mt-0.5">
                  {activeFeature.description[language]}
                </p>
              </div>
            </div>

            {activeFeature.id === 'quick-controls' && (
              <div className="flex flex-wrap items-center gap-1.5 shrink-0 text-[11.5px] font-bold">
                {['Wi-Fi', 'Bluetooth', language === 'es' ? 'No Molestar' : 'DND', language === 'es' ? 'Rotación' : 'Rotate', 'RAM'].map((chip) => (
                  <span
                    key={chip}
                    className="px-2.5 py-1 rounded-[7px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.12] text-[#0284C7] dark:text-[#38BDF8]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            )}

            {activeFeature.id === 'stats' && (
              <div className="flex items-center gap-2 shrink-0 text-[12px] font-extrabold tabular-nums">
                <span className="px-2.5 py-1 rounded-[7px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8]">
                  60 FPS
                </span>
                <span className="px-2.5 py-1 rounded-[7px] bg-[#FEF3C7] dark:bg-[#F59E0B]/20 text-[#D97706] dark:text-[#FBBF24]">
                  38°C CPU
                </span>
                <span className="px-2.5 py-1 rounded-[7px] bg-[#D1FAE5] dark:bg-[#10B981]/20 text-[#059669] dark:text-[#34D399]">
                  RAM
                </span>
              </div>
            )}
          </div>
        </div>
      </CosReveal>

      {/* Lightbox Modal (portaled to document.body above all sections) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal={isModalOpen}
            aria-hidden={!isModalOpen}
            aria-label="COS HUB Overlay"
            onClick={() => setIsModalOpen(false)}
            className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-[opacity,backdrop-filter] ease-[cubic-bezier(0.4,0,0.2,1)] ${modalDuration} ${
              isModalOpen
                ? 'opacity-100 backdrop-blur-md bg-[#0D101D]/68 pointer-events-auto'
                : 'opacity-0 backdrop-blur-none bg-[#0D101D]/0 pointer-events-none'
            }`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-[min(1180px,calc((90vh-96px)*2.1667))] rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.5)] p-3 sm:p-4 transition-[transform,opacity] ease-[cubic-bezier(0.4,0,0.2,1)] ${modalDuration} ${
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
          </div>,
          document.body
        )}
    </section>
  );
}
