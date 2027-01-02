import { useEffect, useState } from 'react';
import type { Language } from '../data/content';
import { KEY_PILLARS, SECTIONS_COPY } from '../data/features';
import { CosReveal, useAnimatedCounter } from './CosReveal';
import { CosGamepadArt, CosStickerIcon } from './CosStickerIcon';

interface CosKeyPillarsSectionProps {
  language: Language;
}

const SCRAPER_SOURCES = ['ScreenScraper', 'SteamGridDB', 'IGDB'] as const;

function CosLargeGamepadVisual() {
  return (
    <div className="relative overflow-hidden rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/85 border border-[#E2E8F0] dark:border-white/[0.10] py-3 px-4 flex items-center justify-center min-h-[108px]">
      {/* Subtle COS ambient halo behind controller (pure radial gradient, no GPU blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-52 h-24 rounded-full opacity-55 dark:opacity-75 transition-opacity duration-300 group-hover/card:opacity-95"
        style={{
          background:
            'radial-gradient(ellipse, rgba(56,189,248,0.26), rgba(124,108,246,0.16) 52%, transparent 74%)',
        }}
      />

      <CosGamepadArt
        width={154}
        height={92}
        className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:-translate-y-1 group-hover/card:scale-[1.03]"
      />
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
      className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 pt-2 pb-12 sm:pb-16"
    >
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-10 sm:mb-12" />
      </CosReveal>

      {/* Editorial Split Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-10 mb-8 sm:mb-9">
        <div className="max-w-[580px] text-left">
          <CosReveal variant="blur-up" delay={0}>
            <p className="inline-flex items-center px-3.5 py-1 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] border border-[#BAE6FD]/80 dark:border-white/[0.12] text-[15px] sm:text-[15.5px] font-extrabold tracking-tight text-[#0284C7] dark:text-[#38BDF8] mb-3">
              {ui.pillarsKicker}
            </p>
          </CosReveal>
          <CosReveal variant="blur-up" delay={80}>
            <h2
              id="cos-pillars-heading"
              className="text-[clamp(2rem,3.4vw,2.75rem)] font-extrabold tracking-tight leading-[1.15] text-[#182538] dark:text-[#F8FAFC]"
              style={{ textWrap: 'balance' }}
            >
              {ui.pillarsTitleLead}
              <span className="cos-gradient-text">{ui.pillarsTitleAccent}</span>
            </h2>
          </CosReveal>
        </div>

        <CosReveal variant="right" delay={140} className="lg:max-w-[460px]">
          <p className="text-[17.5px] sm:text-[18.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1] lg:text-right">
            {ui.pillarsSubtitle}
          </p>
        </CosReveal>
      </div>

      {/* 3 Focused Core Pillars — Wide Full-Width Spread */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
        {/* Pillar 1: Native Input + Large Controller */}
        <CosReveal variant="up" delay={40} className="h-full">
          <div className="cos-focus-ring group/card h-full rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_14px_32px_-10px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.58)]">
            <div>
              <div className="mb-3">
                <CosStickerIcon id="gamepad" size={36} className="cos-dock-gamepad" />
              </div>

              <h3 className="text-[21.5px] sm:text-[22.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {gamepadPillar.title[language]}
              </h3>
              <p className="mt-2 text-[16.5px] sm:text-[17px] leading-[1.62] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {gamepadPillar.description[language]}
              </p>
            </div>

            <CosLargeGamepadVisual />
          </div>
        </CosReveal>

        {/* Pillar 2: Scraping */}
        <CosReveal variant="up" delay={140} className="h-full">
          <div className="cos-focus-ring group/card h-full rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_14px_32px_-10px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.58)]">
            <div>
              <div className="mb-3">
                <CosStickerIcon id="scraper" size={38} className="cos-dock-scale" />
              </div>

              <h3 className="text-[21.5px] sm:text-[22.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {scrapingPillar.title[language]}
              </h3>
              <p className="mt-2 text-[16.5px] sm:text-[17px] leading-[1.62] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {scrapingPillar.description[language]}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/85 border border-[#E2E8F0] dark:border-white/[0.10] p-3.5 space-y-2.5 min-h-[108px] flex flex-col justify-center">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[14.5px] sm:text-[15px] font-extrabold">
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
              <div className="grid grid-cols-3 gap-2 text-center text-[14.5px] sm:text-[15px] font-semibold">
                {scraperAssets.map((asset, idx) => {
                  const isActive = activeScraperIdx === idx;
                  return (
                    <button
                      key={asset}
                      type="button"
                      onClick={() => setActiveScraperIdx(idx)}
                      className={`relative overflow-hidden rounded-[8px] py-1.5 px-1 border transition-[background-color,border-color,color,transform] duration-260 cursor-pointer ${
                        isActive
                          ? 'cos-gradient-bg border-transparent text-white font-bold shadow-xs scale-[1.03]'
                          : 'bg-[#FFFFFF] dark:bg-[#181B21] border-[#E2E8F0] dark:border-white/[0.12] text-[#334155] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent cos-cover-glint"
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
            className="cos-focus-ring group/card h-full rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_14px_32px_-10px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.58)]"
          >
            <div>
              <div className="mb-3">
                <CosStickerIcon id="achievements" size={38} className="cos-dock-scale" />
              </div>

              <h3 className="text-[21.5px] sm:text-[22.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {rcheevosPillar.title[language]}
              </h3>
              <p className="mt-2 text-[16.5px] sm:text-[17px] leading-[1.62] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {rcheevosPillar.description[language]}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/85 border border-[#E2E8F0] dark:border-white/[0.10] p-4 min-h-[108px] flex flex-col justify-center">
              <div className="flex items-center justify-between text-[16px] sm:text-[16.5px] font-bold mb-2.5">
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
