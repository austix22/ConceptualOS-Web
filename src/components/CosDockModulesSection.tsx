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

/**
 * Interactive 1:1 COS Launcher Floating Dock + Smooth Morphing Preview Stage.
 * Replaces 6 heavy repeated cards with the authentic floating circular icon capsule
 * (`Novedades · Logros · Tienda · Álbum · Mandos · Ajustes`) and one animated preview window.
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
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14"
    >
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-10 sm:mb-12" />
      </CosReveal>

      {/* Section Header */}
      <div className="max-w-[680px] mx-auto text-center mb-7 sm:mb-9">
        <CosReveal variant="blur-up" delay={0}>
          <p className="text-[16px] sm:text-[17px] font-extrabold tracking-tight text-[#0284C7] dark:text-[#38BDF8] mb-2">
            {ui.sectionKicker}
          </p>
        </CosReveal>
        <CosReveal variant="blur-up" delay={80}>
          <h2
            id="cos-dock-modules-heading"
            className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold tracking-tight leading-[1.16] text-[#182538] dark:text-[#F8FAFC] mb-2.5"
            style={{ textWrap: 'balance' }}
          >
            {ui.sectionTitle}
            <span className="cos-gradient-text">{ui.sectionTitleAccent}</span>
          </h2>
        </CosReveal>
        <CosReveal variant="up" delay={140}>
          <p className="text-[16px] sm:text-[17px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
            {ui.sectionSubtitle}
          </p>
        </CosReveal>
      </div>

      {/* Authentic Floating COS Dock Capsule */}
      <CosReveal variant="scale" delay={120}>
        <div
          className="flex justify-center mb-6 sm:mb-7"
          onMouseEnter={() => setIsPaused(true)}
        >
          <div
            role="tablist"
            aria-label={ui.allSectionsLabel}
            className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 sm:gap-3.5 px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-[22px] sm:rounded-full bg-[#FFFFFF]/95 dark:bg-[#1E2638]/95 border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_34px_-10px_rgba(24,37,56,0.14)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.58)] backdrop-blur-md"
          >
            {COS_MODULES.map((item) => {
              const isSelected = item.id === activeModule.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(item.id)}
                  onMouseEnter={() => handleSelect(item.id)}
                  className={`group/card relative flex flex-col items-center gap-1.5 px-2 py-1 rounded-[12px] transition-transform duration-220 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none ${
                    isSelected
                      ? '-translate-y-1 scale-[1.06]'
                      : 'hover:-translate-y-0.5'
                  }`}
                >
                  <span
                    data-focused={isSelected ? 'true' : 'false'}
                    className={`cos-focus-ring relative w-11 h-11 sm:w-12 sm:h-12 rounded-full border shadow-xs flex items-center justify-center transition-colors duration-180 ${
                      isSelected
                        ? 'bg-[#E0F2FE] dark:bg-[#28344B] border-[#0EA5E9]/30 dark:border-white/[0.16]'
                        : 'bg-[#F2F4F8] dark:bg-[#151B2B] border-[#E2E8F0] dark:border-white/[0.12] group-hover/card:bg-[#E0F2FE]/55 dark:group-hover/card:bg-[#28344B]/70'
                    }`}
                  >
                    <CosModuleIcon id={item.id} size={30} />
                  </span>
                  <span
                    className={`text-[13.5px] leading-none whitespace-nowrap transition-colors duration-180 ${
                      isSelected
                        ? 'font-extrabold text-[#0284C7] dark:text-[#38BDF8]'
                        : 'font-semibold text-[#334155] dark:text-[#CBD5E1]'
                    }`}
                  >
                    {item.name[language]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </CosReveal>

      {/* Single Morphing Interactive Preview Card */}
      <CosReveal variant="up" delay={180}>
        <div
          onMouseEnter={() => setIsPaused(true)}
          className="relative max-w-[1020px] mx-auto rounded-[16px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_38px_-12px_rgba(24,37,56,0.12)] dark:shadow-[0_20px_46px_-12px_rgba(0,0,0,0.56)] p-5 sm:p-7 overflow-hidden"
        >
          {/* Top Accent Line */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] cos-gradient-flow"
          />

          <div
            key={activeModule.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center ${
              morphDir === 'next' ? 'cos-morph-next' : 'cos-morph-prev'
            }`}
          >
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-[12px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.12] flex items-center justify-center shrink-0">
                  <CosModuleIcon id={activeModule.id} size={34} animated={false} />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                    {activeModule.kicker[language]}
                  </p>
                  <h3 className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#182538] dark:text-[#F8FAFC] leading-tight">
                    {activeModule.name[language]}
                  </h3>
                </div>
              </div>

              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.62] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {activeModule.teaser[language]}
              </p>

              <ul className="space-y-2.5 pt-1">
                {activeModule.bullets[language].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-[15px] font-semibold text-[#182538] dark:text-[#F8FAFC]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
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
