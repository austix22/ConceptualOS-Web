import { useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../data/content';
import {
  COS_MODULES,
  MODULES_UI_COPY,
  type CosModuleItem,
  type ModuleId,
} from '../data/modules';
import { CosModuleIcon, CosModulePreview } from './CosModulePreviews';
import { CosReveal } from './CosReveal';

interface CosDockModulesSectionProps {
  language: Language;
  onSelectModule: (id: ModuleId) => void;
}

interface TiltCardProps {
  item: CosModuleItem;
  language: Language;
  openActionLabel: string;
  onSelect: () => void;
}

function Interactive3DModuleCard({
  item,
  language,
  openActionLabel,
  onSelect,
}: TiltCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 9;
    const rx = (0.5 - py) * 9;
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <button
        type="button"
        onClick={onSelect}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
          transition: tilt.active
            ? 'transform 110ms ease-out, box-shadow 200ms ease'
            : 'transform 320ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 260ms ease',
          transformStyle: 'preserve-3d',
        }}
        className="cos-focus-ring group/card relative w-full h-full text-left flex flex-col rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_8px_24px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.5)] hover:shadow-[0_18px_38px_-10px_rgba(14,165,233,0.22)] dark:hover:shadow-[0_22px_42px_-10px_rgba(14,165,233,0.24)] p-4 cursor-pointer focus-visible:outline-none"
      >
        {/* Dynamic pointer-tracking aurora specular highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[14px] transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(14,165,233,0.11), transparent 70%)`,
          }}
        />

        {/* Animated 3D mini-preview stage */}
        <CosModulePreview id={item.id} language={language} />

        {/* Card Header & Teaser */}
        <div className="relative z-10 mt-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-9 h-9 rounded-[9px] flex items-center justify-center shrink-0 border border-black/[0.04] dark:border-white/[0.08] bg-[var(--mod-bg-light)] dark:bg-[var(--mod-bg-dark)]"
              style={
                {
                  '--mod-bg-light': item.accentSoftLight,
                  '--mod-bg-dark': item.accentSoftDark,
                  color: item.accent,
                } as CSSProperties
              }
            >
              <CosModuleIcon id={item.id} className="w-[18px] h-[18px]" />
            </span>
            <div className="min-w-0">
              <h3 className="text-[16px] font-extrabold text-[#182538] dark:text-[#F8FAFC] group-hover/card:text-[#0284C7] dark:group-hover/card:text-[#38BDF8] transition-colors duration-180 truncate">
                {item.name[language]}
              </h3>
              <p className="text-[12px] font-semibold text-[#334155]/85 dark:text-[#CBD5E1]/80 truncate">
                {item.kicker[language]}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] shrink-0 transition-transform duration-180 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5">
            <ArrowUpRight className="w-4 h-4" strokeWidth={2.3} />
          </span>
        </div>

        <p className="relative z-10 mt-2.5 text-[13.5px] leading-[1.55] font-medium text-[#334155] dark:text-[#CBD5E1] flex-1">
          {item.teaser[language]}
        </p>

        <div className="relative z-10 mt-3.5 pt-3 border-t border-[#E2E8F0] dark:border-white/[0.10] flex items-center justify-between">
          <span className="text-[12.5px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
            {openActionLabel}
          </span>
          <span className="text-[12px] font-semibold text-[#334155]/70 dark:text-[#CBD5E1]/70">
            COS Dock
          </span>
        </div>
      </button>
    </div>
  );
}

export function CosDockModulesSection({
  language,
  onSelectModule,
}: CosDockModulesSectionProps) {
  const ui = MODULES_UI_COPY[language];

  return (
    <section
      aria-labelledby="cos-dock-modules-heading"
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14"
    >
      {/* Subtle section hairline divider */}
      <CosReveal variant="divider" duration={760}>
        <div className="w-full h-px bg-[#E2E8F0] dark:bg-white/[0.14] mb-11 sm:mb-12" />
      </CosReveal>

      {/* Section Header — 1-by-1 Reveal */}
      <div className="max-w-[720px] mx-auto text-center mb-8 sm:mb-10">
        <CosReveal variant="blur-up" delay={0}>
          <p className="text-[13px] font-semibold text-[#0284C7] dark:text-[#38BDF8] mb-2.5">
            {ui.sectionKicker}
          </p>
        </CosReveal>
        <CosReveal variant="blur-up" delay={90}>
          <h2
            id="cos-dock-modules-heading"
            className="text-[clamp(1.75rem,3.2vw,2.45rem)] font-extrabold tracking-tight leading-[1.16] text-[#182538] dark:text-[#F8FAFC] mb-3"
            style={{ textWrap: 'balance' }}
          >
            {ui.sectionTitle}
            <span className="cos-gradient-text">{ui.sectionTitleAccent}</span>
          </h2>
        </CosReveal>
        <CosReveal variant="up" delay={170}>
          <p className="text-[15px] sm:text-[15.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
            {ui.sectionSubtitle}
          </p>
        </CosReveal>
      </div>

      {/* 6 Interactive 3D Preview Module Cards — Staggered 1-by-1 Wave */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {COS_MODULES.map((item, idx) => (
          <CosReveal
            key={item.id}
            variant="up"
            delay={idx * 90}
            className="h-full"
          >
            <Interactive3DModuleCard
              item={item}
              language={language}
              openActionLabel={ui.openAction}
              onSelect={() => onSelectModule(item.id)}
            />
          </CosReveal>
        ))}
      </div>
    </section>
  );
}
