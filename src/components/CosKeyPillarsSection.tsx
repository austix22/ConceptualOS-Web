import { useEffect, useState } from 'react';
import { Gamepad2, Smartphone } from 'lucide-react';
import type { Language } from '../data/content';
import { KEY_PILLARS, SECTIONS_COPY } from '../data/features';
import { CosReveal, useAnimatedCounter } from './CosReveal';
import { CosStickerIcon } from './CosStickerIcon';

interface CosKeyPillarsSectionProps {
  language: Language;
}

const INPUT_KEYS = ['LB', 'D-Pad', 'RB'] as const;
const SCRAPER_SOURCES = ['ScreenScraper', 'SteamGridDB', 'IGDB'] as const;

export function CosKeyPillarsSection({ language }: CosKeyPillarsSectionProps) {
  const ui = SECTIONS_COPY[language];
  const [gamepadPillar, scrapingPillar, rcheevosPillar] = KEY_PILLARS;

  const [activeKeyIdx, setActiveKeyIdx] = useState(1);
  const [inputMode, setInputMode] = useState<'gamepad' | 'touch'>('gamepad');
  const [activeScraperIdx, setActiveScraperIdx] = useState(0);
  const { ref: counterRef, value: raPercent, started: raStarted } = useAnimatedCounter(84, 1200);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveKeyIdx((prev) => (prev + 1) % INPUT_KEYS.length);
      setActiveScraperIdx((prev) => (prev + 1) % SCRAPER_SOURCES.length);
    }, 1750);
    return () => window.clearInterval(timer);
  }, []);

  const scraperAssets =
    language === 'es'
      ? ['Carátulas', 'Banners', 'Metadatos']
      : ['Box Art', 'Banners', 'Metadata'];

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
          <p className="text-[13px] font-semibold text-[#0284C7] dark:text-[#38BDF8] mb-2">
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
        {/* Pillar 1: Native Input */}
        <CosReveal variant="up" delay={40} className="h-full">
          <div className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(14,165,233,0.18)]">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <CosStickerIcon id="gamepad" size={32} className="cos-dock-gamepad" />
                <span className="text-[12.5px] font-bold text-[#16A34A] dark:text-[#4ADE80]">
                  {gamepadPillar.category[language]}
                </span>
              </div>

              <h3 className="text-[18.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {gamepadPillar.title[language]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.58] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {gamepadPillar.description[language]}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-3 space-y-2.5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInputMode('gamepad')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 h-8 rounded-[7px] text-[12px] font-bold transition-colors cursor-pointer ${
                    inputMode === 'gamepad'
                      ? 'bg-[#FFFFFF] dark:bg-[#1E2638] text-[#0284C7] dark:text-[#38BDF8] shadow-xs'
                      : 'text-[#334155] dark:text-[#CBD5E1]'
                  }`}
                >
                  <Gamepad2 className="w-3.5 h-3.5" strokeWidth={2.3} />
                  <span>Gamepad</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInputMode('touch')}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 h-8 rounded-[7px] text-[12px] font-bold transition-colors cursor-pointer ${
                    inputMode === 'touch'
                      ? 'bg-[#FFFFFF] dark:bg-[#1E2638] text-[#7C6CF6] dark:text-[#A5B4FC] shadow-xs'
                      : 'text-[#334155] dark:text-[#CBD5E1]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5 -rotate-90" strokeWidth={2.3} />
                  <span>{language === 'es' ? 'Táctil' : 'Touch'}</span>
                </button>
              </div>

              <div className="relative grid grid-cols-3 items-center p-1 rounded-[8px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] text-[11.5px] font-extrabold">
                <span
                  aria-hidden="true"
                  className="cos-segmented-pill pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-[6px] cos-gradient-bg shadow-[0_4px_12px_-3px_rgba(14,165,233,0.45)]"
                  style={{ transform: `translateX(${activeKeyIdx * 100}%)` }}
                />
                {INPUT_KEYS.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveKeyIdx(idx)}
                    className={`relative z-10 py-1 rounded-[6px] transition-colors cursor-pointer ${
                      activeKeyIdx === idx
                        ? 'text-white'
                        : 'text-[#334155] dark:text-[#CBD5E1]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CosReveal>

        {/* Pillar 2: HD Scraping */}
        <CosReveal variant="up" delay={140} className="h-full">
          <div className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(124,108,246,0.18)]">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <CosStickerIcon id="scraper" size={32} className="cos-dock-scale" />
                <span className="text-[12.5px] font-bold text-[#7C6CF6] dark:text-[#A5B4FC]">
                  {scrapingPillar.category[language]}
                </span>
              </div>

              <h3 className="text-[18.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {scrapingPillar.title[language]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.58] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {scrapingPillar.description[language]}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-3 space-y-2.5">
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
              <div className="flex items-center gap-2.5 mb-3">
                <CosStickerIcon id="achievements" size={32} className="cos-dock-scale" />
                <span className="text-[12.5px] font-bold text-[#D97706] dark:text-[#FBBF24]">
                  {rcheevosPillar.category[language]}
                </span>
              </div>

              <h3 className="text-[18.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {rcheevosPillar.title[language]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.58] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {rcheevosPillar.description[language]}
              </p>
            </div>

            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-3.5">
              <div className="flex items-center justify-between text-[12px] font-bold mb-2">
                <span className="text-[#182538] dark:text-[#F8FAFC]">rcheevos · Sync</span>
                <span className="tabular-nums font-extrabold text-[#D97706] dark:text-[#FBBF24]">
                  {raPercent}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden">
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
