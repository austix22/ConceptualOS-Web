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
      className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 pt-2 pb-12 sm:pb-16"
    >
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-10 sm:mb-12" />
      </CosReveal>

      {/* Opposite Split Layout: Screenshot Frame Left (7 cols) + Controls & Details Right (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
        {/* LEFT: Real COS HUB Screenshot Showcase Frame */}
        <CosReveal variant="left" delay={60} duration={700} className="lg:col-span-7 relative">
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
        </CosReveal>

        {/* RIGHT: Editorial Title + Interactive 2x3 Tool Selector & Detail Card */}
        <CosReveal variant="right" delay={100} className="lg:col-span-5">
          <p className="inline-flex items-center px-3.5 py-1 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] border border-[#BAE6FD]/80 dark:border-white/[0.12] text-[15px] sm:text-[15.5px] font-extrabold tracking-tight text-[#0284C7] dark:text-[#38BDF8] mb-3">
            {ui.hubKicker}
          </p>
          <h2
            id="cos-hub-heading"
            className="text-[clamp(2rem,3.4vw,2.75rem)] font-extrabold tracking-tight leading-[1.12] text-[#182538] dark:text-[#F8FAFC]"
            style={{ textWrap: 'balance' }}
          >
            <span className="cos-gradient-text">{ui.hubTitleAccent}</span>
            {ui.hubTitleTail}
          </h2>
          <p className="mt-3 text-[17px] sm:text-[18px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
            {ui.hubDescription}
          </p>

          <div
            className="mt-6 rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_10px_28px_-10px_rgba(24,37,56,0.09)] dark:shadow-[0_14px_34px_-12px_rgba(0,0,0,0.48)] p-4 sm:p-5"
            onMouseEnter={() => setIsUserInteracting(true)}
            onMouseLeave={() => setIsUserInteracting(false)}
          >
            {/* 6 Interactive Tool Buttons in Compact 2-Column Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {HUB_FEATURES.map((feat) => {
                const isFocused = selectedId === feat.id;
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => setSelectedId(feat.id)}
                    onMouseEnter={() => setSelectedId(feat.id)}
                    data-focused={isFocused ? 'true' : 'false'}
                    className={`cos-focus-ring relative inline-flex items-center gap-2.5 min-h-[44px] px-3.5 py-2 rounded-[9px] text-left text-[15px] sm:text-[15.5px] transition-[background-color,color,transform] duration-180 active:scale-[0.98] cursor-pointer focus-visible:outline-none ${
                      isFocused
                        ? 'cos-gradient-bg text-white font-extrabold shadow-xs'
                        : 'bg-[#E7ECF3]/85 dark:bg-[#101216]/80 text-[#334155] dark:text-[#CBD5E1] font-semibold hover:text-[#182538] dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span className="shrink-0">
                      <HubFeatureIcon id={feat.id} />
                    </span>
                    <span className="truncate">{feat.title[language]}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Feature Detail Strip */}
            <div
              key={activeFeature.id}
              className="cos-caption-morph mt-4 pt-4 border-t border-[#E2E8F0] dark:border-white/[0.12] flex items-start gap-3.5 min-h-[104px] sm:min-h-[94px]"
            >
              <span className="w-10 h-10 rounded-[10px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] border border-[#BAE6FD]/70 dark:border-white/[0.12] inline-flex items-center justify-center shrink-0 mt-0.5">
                <HubFeatureIcon id={activeFeature.id} />
              </span>
              <div>
                <h3 className="text-[18px] sm:text-[19px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                  {activeFeature.title[language]}
                </h3>
                <p className="text-[16px] sm:text-[16.5px] leading-[1.55] font-medium text-[#334155] dark:text-[#CBD5E1] mt-1">
                  {activeFeature.description[language]}
                </p>
              </div>
            </div>
          </div>
        </CosReveal>
      </div>
    </section>
  );
}
