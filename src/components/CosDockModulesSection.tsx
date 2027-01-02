import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import type { Language } from '../data/content';
import { COS_MODULES, MODULES_UI_COPY, type ModuleId } from '../data/modules';
import { CosModuleIcon, CosModulePreview } from './CosModulePreviews';
import { CosReveal } from './CosReveal';

interface CosDockModulesSectionProps {
  language: Language;
  selectedId: ModuleId;
  onSelectModule: (id: ModuleId) => void;
}

const MODULE_PASTEL_BG: Record<ModuleId, string> = {
  novedades: 'bg-[#FFE4E6] dark:bg-[#E11D48]/22',
  logros: 'bg-[#FEF3C7] dark:bg-[#F59E0B]/20',
  tienda: 'bg-[#FFEDD5] dark:bg-[#F97316]/20',
  album: 'bg-[#E0F2FE] dark:bg-[#0EA5E9]/22',
  mandos: 'bg-[#DCFCE7] dark:bg-[#22C55E]/20',
  ajustes: 'bg-[#E2E8F0] dark:bg-[#94A3B8]/22',
};

/**
 * Interactive 1:1 COS Launcher Floating Dock + Smooth Morphing Preview Stage.
 * Symmetric capsule padding (top, bottom, left, right) matching COS Launcher's dock
 * with individual pastel tints and aligned section labels beneath.
 */
export function CosDockModulesSection({
  language,
  selectedId,
  onSelectModule,
}: CosDockModulesSectionProps) {
  const ui = MODULES_UI_COPY[language];
  const [isPaused, setIsPaused] = useState(false);
  const [morphDir, setMorphDir] = useState<'next' | 'prev'>('next');
  const prevIndexRef = useRef(0);

  const activeIndex = Math.max(
    0,
    COS_MODULES.findIndex((m) => m.id === selectedId)
  );
  const activeModule = COS_MODULES[activeIndex];

  useEffect(() => {
    if (activeIndex !== prevIndexRef.current) {
      setMorphDir(activeIndex > prevIndexRef.current ? 'next' : 'prev');
      prevIndexRef.current = activeIndex;
    }
  }, [activeIndex]);

  // Gentle auto-cycle through dock modules until user interacts
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      const next = COS_MODULES[(activeIndex + 1) % COS_MODULES.length];
      onSelectModule(next.id);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, onSelectModule]);

  const handleSelect = (id: ModuleId) => {
    setIsPaused(true);
    onSelectModule(id);
  };

  return (
    <section
      id="dock"
      aria-labelledby="cos-dock-modules-heading"
      className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 pt-2 pb-12 sm:pb-16"
    >
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-10 sm:mb-12" />
      </CosReveal>

      {/* Split Header + Interactive Floating COS Dock Capsule */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-7 xl:gap-10 mb-7 sm:mb-8">
        <div className="max-w-[580px] text-left">
          <CosReveal variant="blur-up" delay={0}>
            <p className="inline-flex items-center px-3.5 py-1 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] border border-[#BAE6FD]/80 dark:border-white/[0.12] text-[15px] sm:text-[15.5px] font-extrabold tracking-tight text-[#0284C7] dark:text-[#38BDF8] mb-3">
              {ui.sectionKicker}
            </p>
          </CosReveal>
          <CosReveal variant="blur-up" delay={80}>
            <h2
              id="cos-dock-modules-heading"
              className="text-[clamp(2rem,3.4vw,2.75rem)] font-extrabold tracking-tight leading-[1.15] text-[#182538] dark:text-[#F8FAFC] mb-2.5"
              style={{ textWrap: 'balance' }}
            >
              {ui.sectionTitle}
              <span className="cos-gradient-text">{ui.sectionTitleAccent}</span>
            </h2>
          </CosReveal>
          <CosReveal variant="up" delay={140}>
            <p className="text-[17.5px] sm:text-[18.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
              {ui.sectionSubtitle}
            </p>
          </CosReveal>
        </div>

        {/* Authentic Slim Floating COS Dock Capsule + Responsive Mobile 3x2 Dock */}
        <CosReveal variant="scale" delay={120} className="w-full xl:w-auto xl:shrink-0">
          <div
            className="flex flex-col items-center sm:items-start xl:items-end"
            onMouseEnter={() => setIsPaused(true)}
          >
            {/* Mobile (< 640px): Clean 3x2 frosted dock so labels stay large & readable with zero overlap */}
            <div
              role="tablist"
              aria-label={ui.allSectionsLabel}
              className="grid sm:hidden grid-cols-3 gap-2.5 w-full max-w-[400px] p-3 rounded-[20px] bg-[#FFFFFF]/95 dark:bg-[#181B21]/95 border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_34px_-10px_rgba(24,37,56,0.14)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.58)] backdrop-blur-md"
            >
              {COS_MODULES.map((item) => {
                const isSelected = item.id === activeModule.id;
                return (
                  <button
                    key={`mob-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelect(item.id)}
                    className={`group/card flex flex-col items-center gap-2 py-2 px-1 rounded-[12px] transition-transform duration-180 cursor-pointer focus-visible:outline-none ${
                      isSelected ? 'scale-[1.03]' : ''
                    }`}
                  >
                    <span
                      data-focused={isSelected ? 'true' : 'false'}
                      className={`cos-focus-ring relative w-12 h-12 rounded-full border flex items-center justify-center transition-colors duration-180 ${
                        MODULE_PASTEL_BG[item.id]
                      } ${
                        isSelected
                          ? 'border-transparent shadow-sm'
                          : 'border-[#E2E8F0]/80 dark:border-white/[0.12]'
                      }`}
                    >
                      <CosModuleIcon id={item.id} size={29} />
                    </span>
                    <span
                      className={`text-[14.5px] leading-tight whitespace-nowrap ${
                        isSelected
                          ? 'font-extrabold cos-gradient-text'
                          : 'font-semibold text-[#334155] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {item.name[language]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tablet / Desktop (>= 640px): Symmetric 12px padding all around (top = bottom = left = right = 12px) */}
            <div className="hidden sm:flex flex-col items-center">
              <div
                role="tablist"
                aria-label={ui.allSectionsLabel}
                className="inline-flex items-center gap-[24px] p-[12px] rounded-full bg-[#FFFFFF]/95 dark:bg-[#181B21]/95 border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_34px_-10px_rgba(24,37,56,0.14)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.58)] backdrop-blur-md"
              >
                {COS_MODULES.map((item) => {
                  const isSelected = item.id === activeModule.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={item.name[language]}
                      onClick={() => handleSelect(item.id)}
                      onMouseEnter={() => handleSelect(item.id)}
                      data-focused={isSelected ? 'true' : 'false'}
                      className={`cos-focus-ring group/card relative w-[52px] h-[52px] rounded-full border flex items-center justify-center shrink-0 transition-[transform,background-color,border-color] duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none ${
                        MODULE_PASTEL_BG[item.id]
                      } ${
                        isSelected
                          ? 'border-transparent -translate-y-0.5 scale-[1.08] shadow-sm'
                          : 'border-[#E2E8F0]/80 dark:border-white/[0.12] hover:-translate-y-0.5 hover:scale-[1.04]'
                      }`}
                    >
                      <CosModuleIcon id={item.id} size={30} />
                    </button>
                  );
                })}
              </div>

              {/* Aligned 76px columns = 12px padding*2 + 52px button + 24px gap -> exact center alignment under every circle */}
              <div className="mt-3 w-[456px] grid grid-cols-6 justify-items-center">
                {COS_MODULES.map((item) => {
                  const isSelected = item.id === activeModule.id;
                  return (
                    <button
                      key={`label-${item.id}`}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`flex justify-center text-[15.5px] leading-none whitespace-nowrap cursor-pointer transition-colors duration-180 ${
                        isSelected
                          ? 'font-extrabold cos-gradient-text'
                          : 'font-semibold text-[#526075] dark:text-[#A3B1C6] hover:text-[#182538] dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      {item.name[language]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </CosReveal>
      </div>

      {/* Full-Width Morphing Interactive Preview Stage */}
      <CosReveal variant="up" delay={180}>
        <div
          onMouseEnter={() => setIsPaused(true)}
          className="relative w-full rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_38px_-12px_rgba(24,37,56,0.12)] dark:shadow-[0_20px_46px_-12px_rgba(0,0,0,0.56)] p-4.5 sm:p-8 lg:p-10 overflow-hidden"
        >
          {/* Top Accent Line */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] cos-gradient-flow"
          />

          <div
            key={activeModule.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center ${
              morphDir === 'next' ? 'cos-morph-next' : 'cos-morph-prev'
            }`}
          >
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <span
                  className={`w-12 h-12 rounded-[10px] border border-[#E2E8F0]/80 dark:border-white/[0.12] flex items-center justify-center shrink-0 ${
                    MODULE_PASTEL_BG[activeModule.id]
                  }`}
                >
                  <CosModuleIcon id={activeModule.id} size={34} animated={false} />
                </span>
                <div>
                  <p className="text-[15.5px] sm:text-[16px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                    {activeModule.kicker[language]}
                  </p>
                  <h3 className="text-[26px] sm:text-[30px] font-extrabold tracking-tight text-[#182538] dark:text-[#F8FAFC] leading-tight">
                    {activeModule.name[language]}
                  </h3>
                </div>
              </div>

              <p className="text-[17px] sm:text-[18px] leading-[1.62] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {activeModule.teaser[language]}
              </p>

              <ul className="space-y-2.5 pt-1">
                {activeModule.bullets[language].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-[16.5px] sm:text-[17px] font-semibold text-[#182538] dark:text-[#F8FAFC]"
                  >
                    <span className="w-5 h-5 rounded-[6px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Interactive Diorama */}
            <div className="lg:col-span-6">
              <CosModulePreview id={activeModule.id} language={language} />
            </div>
          </div>
        </div>
      </CosReveal>
    </section>
  );
}
