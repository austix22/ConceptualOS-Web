import { useEffect, useState } from 'react';
import type { Language } from '../data/content';
import { KEY_PILLARS, SECTIONS_COPY } from '../data/features';
import { CosReveal, useAnimatedCounter } from './CosReveal';
import { CosStickerIcon } from './CosStickerIcon';

interface CosKeyPillarsSectionProps {
  language: Language;
}

const SCRAPER_SOURCES = ['ScreenScraper', 'SteamGridDB', 'IGDB'] as const;

function CosLargeGamepadVisual() {
  return (
    <div className="relative overflow-hidden rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] py-3.5 px-4 flex items-center justify-center min-h-[104px]">
      {/* Subtle COS ambient halo behind controller */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-36 h-16 rounded-full blur-2xl cos-gradient-bg opacity-20 dark:opacity-30 transition-opacity duration-300 group-hover/card:opacity-40"
      />

      <svg
        width="136"
        height="78"
        viewBox="0 0 136 78"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="relative z-10 cos-dock-gamepad drop-shadow-[0_8px_16px_rgba(14,165,233,0.18)]"
      >
        <defs>
          <linearGradient id="cosPadBodyLight" x1="14" y1="12" x2="122" y2="66" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E6EDF6" />
          </linearGradient>
          <linearGradient id="cosPadAccent" x1="22" y1="20" x2="114" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="50%" stopColor="#7C6CF6" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        {/* Shoulder triggers LB / RB */}
        <path
          d="M27 14C27 10.5 31 8.5 36.5 8.5H47C49.5 8.5 51 10 51 12.5V16H27V14Z"
          fill="url(#cosPadAccent)"
          opacity="0.9"
        />
        <path
          d="M85 12.5C85 10 86.5 8.5 89 8.5H99.5C105 8.5 109 10.5 109 14V16H85V12.5Z"
          fill="url(#cosPadAccent)"
          opacity="0.9"
        />

        {/* Ergonomic console controller shell */}
        <path
          d="M35 15H101C113 15 121.5 23.5 124.5 36.5L128 53.5C129.6 61.5 124.6 68.5 117.2 68.5C112.4 68.5 108.4 65.5 105.6 61.2L98.4 50.5C96.8 48.2 94.3 47 91.5 47H44.5C41.7 47 39.2 48.2 37.6 50.5L30.4 61.2C27.6 65.5 23.6 68.5 18.8 68.5C11.4 68.5 6.4 61.5 8 53.5L11.5 36.5C14.5 23.5 23 15 35 15Z"
          className="fill-[#FFFFFF] dark:fill-[#1E2638] stroke-[#CBD5E1] dark:stroke-white/20"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Left D-Pad cross */}
        <rect x="31" y="25" width="7" height="19" rx="2.2" className="fill-[#334155] dark:fill-[#CBD5E1]" />
        <rect x="25" y="31" width="19" height="7" rx="2.2" className="fill-[#334155] dark:fill-[#CBD5E1]" />

        {/* Left & Right Analog Sticks with COS Cyan-Lilac rings */}
        <circle cx="51" cy="41" r="7.5" className="fill-[#E2E8F0] dark:fill-[#0D101D]" stroke="#0EA5E9" strokeWidth="1.8" />
        <circle cx="51" cy="41" r="4.2" className="fill-[#182538] dark:fill-[#38BDF8]" />

        <circle cx="85" cy="41" r="7.5" className="fill-[#E2E8F0] dark:fill-[#0D101D]" stroke="#7C6CF6" strokeWidth="1.8" />
        <circle cx="85" cy="41" r="4.2" className="fill-[#182538] dark:fill-[#A78BFA]" />

        {/* Center COS Menu / Guide Pill */}
        <rect x="61.5" y="26.5" width="13" height="5" rx="2.5" fill="url(#cosPadAccent)" />

        {/* Authentic COS A/B/X/Y Face Buttons */}
        <circle cx="101.5" cy="26.5" r="3.4" fill="#F59E0B" />
        <circle cx="109" cy="34" r="3.4" fill="#EF4444" />
        <circle cx="101.5" cy="41.5" r="3.4" fill="#22C55E" />
        <circle cx="94" cy="34" r="3.4" fill="#3B82F6" />
      </svg>
    </div>
  );
}

export function CosKeyPillarsSection({ language }: CosKeyPillarsSectionProps) {
  const ui = SECTIONS_COPY[language];
  const [gamepadPillar, scrapingPillar, rcheevosPillar] = KEY_PILLARS;

  const [activeScraperIdx, setActiveScraperIdx] = useState(0);
  const { ref: counterRef, value: raPercent, started: raStarted } = useAnimatedCounter(84, 1200);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveScraperIdx((prev) => (prev + 1) % SCRAPER_SOURCES.length);
    }, 1750);
    return () => window.clearInterval(timer);
  }, []);

  const scraperAssets =
    language === 'es'
      ? ['Íconos', 'Fondos', 'Metadatos']
      : ['Icons', 'Backgrounds', 'Metadata'];

  return (
    <section
      id="pilares"
      aria-labelledby="cos-pillars-heading"
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14"
    >
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-10 sm:mb-12" />
      </CosReveal>

      {/* Compact Section Header */}
      <div className="max-w-[680px] mx-auto text-center mb-8 sm:mb-9">
        <CosReveal variant="blur-up" delay={0}>
          <p className="text-[15px] sm:text-[16px] font-extrabold tracking-tight text-[#0284C7] dark:text-[#38BDF8] mb-2">
            {ui.pillarsKicker}
          </p>
        </CosReveal>
        <CosReveal variant="blur-up" delay={80}>
          <h2
            id="cos-pillars-heading"
            className="text-[clamp(1.7rem,3.1vw,2.4rem)] font-extrabold tracking-tight leading-[1.15] text-[#182538] dark:text-[#F8FAFC] mb-2.5"
            style={{ textWrap: 'balance' }}
          >
            {ui.pillarsTitleLead}
            <span className="cos-gradient-text">{ui.pillarsTitleAccent}</span>
          </h2>
        </CosReveal>
        <CosReveal variant="up" delay={140}>
          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
            {ui.pillarsSubtitle}
          </p>
        </CosReveal>
      </div>

      {/* 3 Focused Core Pillars — Zero overlap with COS HUB */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        {/* Pillar 1: Native Input + Large Controller */}
        <CosReveal variant="up" delay={40} className="h-full">
          <div className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(14,165,233,0.18)]">
            <div>
              <div className="mb-3">
                <CosStickerIcon id="gamepad" size={36} className="cos-dock-gamepad" />
              </div>

              <h3 className="text-[18.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {gamepadPillar.title[language]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.58] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {gamepadPillar.description[language]}
              </p>
            </div>

            <CosLargeGamepadVisual />
          </div>
        </CosReveal>

        {/* Pillar 2: Scraping */}
        <CosReveal variant="up" delay={140} className="h-full">
          <div className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(124,108,246,0.18)]">
            <div>
              <div className="mb-3">
                <CosStickerIcon id="scraper" size={36} className="cos-dock-scale" />
              </div>

              <h3 className="text-[18.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {scrapingPillar.title[language]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.58] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {scrapingPillar.description[language]}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-3 space-y-2.5 min-h-[104px] flex flex-col justify-center">
              <div className="flex items-center justify-between text-[11.5px] font-extrabold">
                {SCRAPER_SOURCES.map((source, idx) => (
                  <button
                    key={source}
                    type="button"
                    onClick={() => setActiveScraperIdx(idx)}
                    className={`transition-colors cursor-pointer ${
                      activeScraperIdx === idx
                        ? 'text-[#0284C7] dark:text-[#38BDF8]'
                        : 'text-[#334155]/75 dark:text-[#CBD5E1]/70'
                    }`}
                  >
                    {source}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-[11.5px] font-semibold">
                {scraperAssets.map((asset, idx) => {
                  const isActive = activeScraperIdx === idx;
                  return (
                    <button
                      key={asset}
                      type="button"
                      onClick={() => setActiveScraperIdx(idx)}
                      className={`relative overflow-hidden rounded-[7px] py-1.5 border transition-[background-color,border-color,color,transform] duration-260 cursor-pointer ${
                        isActive
                          ? 'bg-[#E0F2FE] dark:bg-[#28344B] border-[#0EA5E9]/45 text-[#0284C7] dark:text-[#38BDF8] font-bold scale-[1.03]'
                          : 'bg-[#FFFFFF] dark:bg-[#1E2638] border-[#E2E8F0] dark:border-white/[0.12] text-[#334155] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 dark:via-white/20 to-transparent cos-cover-glint"
                        />
                      )}
                      <span className="relative z-10">{asset}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </CosReveal>

        {/* Pillar 3: RetroAchievements (rcheevos) */}
        <CosReveal variant="up" delay={240} className="h-full">
          <div
            ref={counterRef}
            className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(245,158,11,0.18)]"
          >
            <div>
              <div className="mb-3">
                <CosStickerIcon id="achievements" size={36} className="cos-dock-scale" />
              </div>

              <h3 className="text-[18.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {rcheevosPillar.title[language]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.58] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {rcheevosPillar.description[language]}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-4 min-h-[104px] flex flex-col justify-center">
              <div className="flex items-center justify-between text-[13px] font-bold mb-2.5">
                <span className="text-[#182538] dark:text-[#F8FAFC]">
                  {language === 'es' ? 'Logros' : 'Achievements'}
                </span>
                <span className="tabular-nums font-extrabold text-[#D97706] dark:text-[#FBBF24]">
                  {raPercent}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden">
                <div
                  className="relative h-full w-full origin-left rounded-full bg-gradient-to-r from-[#F59E0B] via-[#0EA5E9] to-[#7C6CF6] overflow-hidden transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: `scaleX(${raStarted ? 0.84 : 0})` }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent cos-shimmer-bar"
                  />
                </div>
              </div>
            </div>
          </div>
        </CosReveal>
      </div>
    </section>
  );
}
