import { useEffect, useState } from 'react';
import {
  ArrowDown,
  CloudDownload,
  Gamepad2,
  Layers,
  SlidersHorizontal,
  Smartphone,
  Trophy,
} from 'lucide-react';
import type { Language } from '../data/content';
import { KEY_PILLARS, SECTIONS_COPY } from '../data/features';
import { CosReveal, useAnimatedCounter } from './CosReveal';

interface CosKeyPillarsSectionProps {
  language: Language;
}

const INPUT_KEYS = ['LB', 'D-Pad · Stick', 'RB'] as const;
const SCRAPER_SOURCES = ['ScreenScraper', 'SteamGridDB', 'IGDB'] as const;

export function CosKeyPillarsSection({ language }: CosKeyPillarsSectionProps) {
  const ui = SECTIONS_COPY[language];
  const [gamepadPillar, scrapingPillar, rcheevosPillar, overlayPillar] = KEY_PILLARS;

  const [activeKeyIdx, setActiveKeyIdx] = useState(1);
  const [activeScraperIdx, setActiveScraperIdx] = useState(0);
  const [overlayTick, setOverlayTick] = useState(0);
  const { ref: counterRef, value: raPercent, started: raStarted } = useAnimatedCounter(84, 1250);

  // Subtle living cycles for the micro-widgets (paused when prefers-reduced-motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveKeyIdx((prev) => (prev + 1) % INPUT_KEYS.length);
      setActiveScraperIdx((prev) => (prev + 1) % SCRAPER_SOURCES.length);
      setOverlayTick((prev) => (prev + 1) % 3);
    }, 1650);
    return () => window.clearInterval(timer);
  }, []);

  const scraperAssets =
    language === 'es'
      ? ['Íconos', 'Fondos', 'Logos']
      : ['Icons', 'Backdrops', 'Logos'];

  const brightnessWidth = overlayTick === 0 ? 74 : overlayTick === 1 ? 58 : 84;
  const volumeWidth = overlayTick === 0 ? 46 : overlayTick === 1 ? 68 : 54;

  return (
    <section
      id="pilares"
      aria-labelledby="cos-pillars-heading"
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14"
    >
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-11 sm:mb-12" />
      </CosReveal>

      {/* Section Header — 1-by-1 Reveal */}
      <div className="max-w-[740px] mx-auto text-center mb-8 sm:mb-10">
        <CosReveal variant="blur-up" delay={0}>
          <p className="text-[13px] font-semibold text-[#0284C7] dark:text-[#38BDF8] mb-2.5">
            {ui.pillarsKicker}
          </p>
        </CosReveal>
        <CosReveal variant="blur-up" delay={90}>
          <h2
            id="cos-pillars-heading"
            className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold tracking-tight leading-[1.15] text-[#182538] dark:text-[#F8FAFC] mb-3"
            style={{ textWrap: 'balance' }}
          >
            {ui.pillarsTitleLead}
            <span className="cos-gradient-text">{ui.pillarsTitleAccent}</span>
          </h2>
        </CosReveal>
        <CosReveal variant="up" delay={170}>
          <p className="text-[15px] sm:text-[15.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
            {ui.pillarsSubtitle}
          </p>
        </CosReveal>
      </div>

      {/* Asymmetric 12-Column Bento Grid (7+5 / 5+7) — Staggered 1-by-1 Entrance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Card 1 (7 cols): Mando Nativo — Navegación 100% Gamepad y táctil */}
        <CosReveal variant="up" delay={40} className="lg:col-span-7 h-full">
          <div className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(14,165,233,0.18)]">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-[9px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
                  <Gamepad2 className="w-[18px] h-[18px] cos-dock-gamepad" strokeWidth={2.2} />
                </span>
                <span className="text-[12.5px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                  {gamepadPillar.category[language]}
                </span>
              </div>

              <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {gamepadPillar.title[language]}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1] max-w-[58ch]">
                {gamepadPillar.description[language]}
              </p>
            </div>

            {/* Live Interactive Gamepad Focus Strip */}
            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] text-[12px] font-bold text-[#182538] dark:text-[#F8FAFC] transition-transform duration-200 group-hover/card:scale-[1.03]">
                  <Gamepad2 className="w-3.5 h-3.5 text-[#0EA5E9]" strokeWidth={2.3} />
                  <span>Gamepad</span>
                </span>
                <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] text-[12px] font-bold text-[#182538] dark:text-[#F8FAFC] transition-transform duration-200 group-hover/card:scale-[1.03]">
                  <Smartphone className="w-3.5 h-3.5 text-[#7C6CF6] -rotate-90" strokeWidth={2.3} />
                  <span>{language === 'es' ? 'Táctil' : 'Touch'}</span>
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[11.5px] font-extrabold">
                {INPUT_KEYS.map((label, idx) => {
                  const isActive = activeKeyIdx === idx;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setActiveKeyIdx(idx)}
                      className={`px-2.5 py-1 rounded-[7px] transition-[background-color,color,transform,box-shadow] duration-260 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                        isActive
                          ? 'cos-gradient-bg text-white shadow-[0_6px_14px_-4px_rgba(14,165,233,0.45)] scale-[1.05]'
                          : 'bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] text-[#334155] dark:text-[#CBD5E1] hover:text-[#0284C7] dark:hover:text-[#38BDF8]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </CosReveal>

        {/* Card 2 (5 cols): ScreenScraper, SteamGridDB e IGDB */}
        <CosReveal variant="up" delay={150} className="lg:col-span-5 h-full">
          <div className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(124,108,246,0.18)]">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-[9px] bg-[#EDE9FE] dark:bg-[#7C6CF6]/20 text-[#7C6CF6] inline-flex items-center justify-center shrink-0">
                  <CloudDownload className="w-[18px] h-[18px] cos-dock-scale" strokeWidth={2.2} />
                </span>
                <span className="text-[12.5px] font-bold text-[#7C6CF6] dark:text-[#A5B4FC]">
                  {scrapingPillar.category[language]}
                </span>
              </div>

              <h3 className="text-[19px] sm:text-[20px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {scrapingPillar.title[language]}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {scrapingPillar.description[language]}
              </p>
            </div>

            {/* Live Scraping Source & Asset Pulse */}
            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-[12px] font-extrabold">
                {SCRAPER_SOURCES.map((source, idx) => (
                  <span key={source} className="inline-flex items-center gap-2">
                    <span
                      className={`transition-colors duration-260 ${
                        activeScraperIdx === idx
                          ? 'text-[#0284C7] dark:text-[#38BDF8]'
                          : 'text-[#182538]/75 dark:text-[#F8FAFC]/70'
                      }`}
                    >
                      {source}
                    </span>
                    {idx < SCRAPER_SOURCES.length - 1 && (
                      <span aria-hidden="true" className="text-[#334155]/35 dark:text-white/25">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-[11.5px] font-semibold">
                {scraperAssets.map((asset, idx) => {
                  const isActive = activeScraperIdx === idx;
                  return (
                    <div
                      key={asset}
                      className={`relative overflow-hidden rounded-[7px] py-1.5 border transition-[background-color,border-color,color,transform] duration-260 ${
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
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CosReveal>

        {/* Card 3 (5 cols): RetroAchievements + motor rcheevos */}
        <CosReveal variant="up" delay={260} className="lg:col-span-5 h-full">
          <div
            ref={counterRef}
            className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(245,158,11,0.18)]"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-[9px] bg-[#FEF3C7] dark:bg-[#F59E0B]/20 text-[#D97706] dark:text-[#FBBF24] inline-flex items-center justify-center shrink-0">
                  <Trophy className="w-[18px] h-[18px] cos-dock-scale" strokeWidth={2.2} />
                </span>
                <span className="text-[12.5px] font-bold text-[#D97706] dark:text-[#FBBF24]">
                  {rcheevosPillar.category[language]}
                </span>
              </div>

              <h3 className="text-[19px] sm:text-[20px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {rcheevosPillar.title[language]}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {rcheevosPillar.description[language]}
              </p>
            </div>

            {/* Scroll-Triggered Animated Progress Counter & Shimmer Fill */}
            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-3.5">
              <div className="flex items-center justify-between text-[12px] font-bold mb-2">
                <span className="text-[#182538] dark:text-[#F8FAFC]">rcheevos · Sync</span>
                <span className="tabular-nums font-extrabold text-[#D97706] dark:text-[#FBBF24]">
                  {raPercent}%
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden">
                <div
                  className="relative h-full w-full origin-left rounded-full bg-gradient-to-r from-[#F59E0B] via-[#0EA5E9] to-[#7C6CF6] overflow-hidden transition-transform duration-[1250ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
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

        {/* Card 4 (7 cols): Overlay durante las partidas */}
        <CosReveal variant="up" delay={360} className="lg:col-span-7 h-full">
          <div className="cos-focus-ring group/card h-full rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.48)] p-5 sm:p-6 flex flex-col justify-between gap-6 transition-[transform,box-shadow] duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-12px_rgba(14,165,233,0.18)]">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-[9px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
                  <Layers className="w-[18px] h-[18px] cos-dock-scale" strokeWidth={2.2} />
                </span>
                <span className="text-[12.5px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                  {overlayPillar.category[language]}
                </span>
              </div>

              <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#182538] dark:text-[#F8FAFC] leading-snug">
                {overlayPillar.title[language]}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1] max-w-[58ch]">
                {overlayPillar.description[language]}
              </p>
            </div>

            {/* Live Breathing Mini-Sliders + Anchor Action */}
            <div className="rounded-[10px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.10] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#182538] dark:text-[#F8FAFC]">
                  <SlidersHorizontal className="w-4 h-4 text-[#0EA5E9] shrink-0" strokeWidth={2.3} />
                  <span className="truncate">
                    {language === 'es'
                      ? 'Brillo · Volumen · Wi-Fi · CPU · RAM'
                      : 'Brightness · Volume · Wi-Fi · CPU · RAM'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 max-w-[260px]" aria-hidden="true">
                  <div className="h-1.5 rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden">
                    <div
                      className="h-full w-full origin-left rounded-full cos-gradient-bg transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ transform: `scaleX(${brightnessWidth / 100})` }}
                    />
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden">
                    <div
                      className="h-full w-full origin-left rounded-full cos-gradient-bg transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ transform: `scaleX(${volumeWidth / 100})` }}
                    />
                  </div>
                </div>
              </div>

              <a
                href="#cos-hub"
                className="group/anchor inline-flex items-center justify-center gap-1.5 h-9 px-[14px] rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
              >
                <span>{ui.overlayAnchorLabel}</span>
                <ArrowDown
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover/anchor:translate-y-0.5"
                  strokeWidth={2.4}
                />
              </a>
            </div>
          </div>
        </CosReveal>
      </div>
    </section>
  );
}
