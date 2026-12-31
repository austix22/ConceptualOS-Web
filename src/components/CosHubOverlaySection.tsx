import { useEffect, useState } from 'react';
import {
  Activity,
  Gamepad2,
  Globe,
  NotebookPen,
  SlidersHorizontal,
  Trophy,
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
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (isUserInteracting) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const idx = HUB_FEATURES.findIndex((f) => f.id === current);
        return HUB_FEATURES[(idx + 1) % HUB_FEATURES.length].id;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isUserInteracting]);

  const activeFeature =
    HUB_FEATURES.find((f) => f.id === selectedId) ?? HUB_FEATURES[0];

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
          <p className="inline-flex items-center px-3.5 py-1 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] border border-[#BAE6FD]/80 dark:border-white/[0.12] text-[15px] sm:text-[15.5px] font-extrabold tracking-tight text-[#0284C7] dark:text-[#38BDF8] mb-3">
            {ui.hubKicker}
          </p>
          <h2
            id="cos-hub-heading"
            className="text-[clamp(2rem,3.5vw,2.75rem)] font-extrabold tracking-tight leading-[1.12] text-[#182538] dark:text-[#F8FAFC]"
            style={{ textWrap: 'balance' }}
          >
            <span className="cos-gradient-text">{ui.hubTitleAccent}</span>
            {ui.hubTitleTail}
          </h2>
        </CosReveal>

        <CosReveal variant="right" delay={100} className="lg:max-w-[460px]">
          <p className="text-[17.5px] sm:text-[18.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1] lg:text-right">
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

          <div className="w-full rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_38px_-10px_rgba(24,37,56,0.12)] dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.6)] p-3 sm:p-4">
            <div className="relative block aspect-[3120/1440] w-full rounded-[10px] overflow-hidden bg-[#080A10]">
              {imageError ? (
                <div className="w-full h-full flex items-center justify-center text-white text-[17px] font-bold">
                  COS HUB Overlay
                </div>
              ) : (
                <img
                  src={COS_HUB_SCREENSHOT}
                  alt={ui.hubScreenshotAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center select-none"
                />
              )}
            </div>

            <div className="mt-3 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-[15.5px] sm:text-[16px] font-medium text-[#334155] dark:text-[#CBD5E1]">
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
          className="mt-6 rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_10px_28px_-10px_rgba(24,37,56,0.09)] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.48)] p-4 sm:p-5"
          onMouseEnter={() => setIsUserInteracting(true)}
          onMouseLeave={() => setIsUserInteracting(false)}
        >
          {/* 6 Interactive Tab Pills */}
          <div className="flex flex-wrap items-center gap-3">
            {HUB_FEATURES.map((feat) => {
              const isFocused = selectedId === feat.id;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => setSelectedId(feat.id)}
                  onMouseEnter={() => setSelectedId(feat.id)}
                  data-focused={isFocused ? 'true' : 'false'}
                  className={`cos-focus-ring relative inline-flex items-center gap-2 min-h-[44px] px-4 py-1.5 rounded-[9px] text-[15.5px] sm:text-[16px] transition-[background-color,color,transform] duration-180 active:scale-[0.98] cursor-pointer focus-visible:outline-none ${
                    isFocused
                      ? 'cos-gradient-bg text-white font-extrabold shadow-xs'
                      : 'bg-[#E7ECF3]/85 dark:bg-[#101216]/80 text-[#334155] dark:text-[#CBD5E1] font-semibold hover:text-[#182538] dark:hover:text-[#F8FAFC]'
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
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="w-11 h-11 rounded-[10px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] border border-[#BAE6FD]/70 dark:border-white/[0.12] inline-flex items-center justify-center shrink-0">
                <HubFeatureIcon id={activeFeature.id} />
              </span>
              <div>
                <h3 className="text-[19px] sm:text-[20px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                  {activeFeature.title[language]}
                </h3>
                <p className="text-[16.5px] sm:text-[17px] leading-[1.58] font-medium text-[#334155] dark:text-[#CBD5E1] mt-0.5">
                  {activeFeature.description[language]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </CosReveal>
    </section>
  );
}
