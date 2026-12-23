import type { CSSProperties } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { Language } from '../data/content';
import {
  COS_MODULES,
  MODULES_UI_COPY,
  type CosModuleItem,
  type ModuleId,
} from '../data/modules';
import { CosModuleIcon, CosModulePreview } from './CosModulePreviews';

interface CosModulePageProps {
  moduleItem: CosModuleItem;
  language: Language;
  onBackHome: () => void;
  onSelectModule: (id: ModuleId) => void;
}

export function CosModulePage({
  moduleItem,
  language,
  onBackHome,
  onSelectModule,
}: CosModulePageProps) {
  const ui = MODULES_UI_COPY[language];
  const highlights = moduleItem.highlights[language];

  return (
    <article
      key={moduleItem.id}
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-20 cos-morph-next"
    >
      {/* Top Navigation Row: Back Home + Quick Dock Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={onBackHome}
          className="cos-focus-ring inline-flex items-center justify-center gap-2 h-9 px-[14px] rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] text-[13px] font-bold whitespace-nowrap shrink-0 self-start cursor-pointer transition-colors duration-180 hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.4} />
          <span>{ui.backHome}</span>
        </button>

        {/* Horizontal Dock Switcher between all 6 dedicated views */}
        <nav
          aria-label={ui.allSectionsLabel}
          className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0"
        >
          {COS_MODULES.map((item) => {
            const isCurrent = item.id === moduleItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectModule(item.id)}
                data-focused={isCurrent ? 'true' : 'false'}
                aria-current={isCurrent ? 'page' : undefined}
                className={`cos-focus-ring inline-flex items-center gap-1.5 h-9 px-3 rounded-[8px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-180 ${
                  isCurrent
                    ? 'bg-[#FFFFFF] dark:bg-[#1E2638] text-[#0284C7] dark:text-[#38BDF8] text-[13.5px] font-extrabold shadow-xs'
                    : 'bg-[#FFFFFF]/65 dark:bg-[#1E2638]/55 text-[#334155] dark:text-[#CBD5E1] text-[13px] font-semibold hover:bg-[#FFFFFF] dark:hover:bg-[#1E2638]'
                }`}
              >
                <span style={{ color: item.accent }} className="inline-flex items-center">
                  <CosModuleIcon id={item.id} className="w-3.5 h-3.5" animated={false} />
                </span>
                <span>{item.name[language]}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Module Hero Card (2-column balanced split) */}
      <div className="rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_12px_36px_-10px_rgba(24,37,56,0.10)] dark:shadow-[0_18px_44px_-12px_rgba(0,0,0,0.55)] p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 mb-4">
              <span
                className="w-11 h-11 rounded-[10px] flex items-center justify-center shrink-0 border border-black/[0.05] dark:border-white/[0.1] bg-[var(--mod-bg-light)] dark:bg-[var(--mod-bg-dark)]"
                style={
                  {
                    '--mod-bg-light': moduleItem.accentSoftLight,
                    '--mod-bg-dark': moduleItem.accentSoftDark,
                    color: moduleItem.accent,
                  } as CSSProperties
                }
              >
                <CosModuleIcon id={moduleItem.id} className="w-5 h-5" animated={false} />
              </span>
              <span className="text-[13px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                {moduleItem.kicker[language]}
              </span>
            </div>

            <h1
              className="text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold tracking-tight leading-[1.12] text-[#182538] dark:text-[#F8FAFC] mb-4"
              style={{ textWrap: 'balance' }}
            >
              {moduleItem.name[language]}
            </h1>

            <p className="text-[15.5px] leading-[1.65] font-medium text-[#334155] dark:text-[#CBD5E1]">
              {moduleItem.pageIntro[language]}
            </p>
          </div>

          <div className="lg:col-span-6 group/card">
            <CosModulePreview id={moduleItem.id} language={language} large />
            <p className="mt-2.5 text-[12px] font-medium text-[#334155]/80 dark:text-[#CBD5E1]/75 text-right">
              {ui.previewLabel} · {moduleItem.name[language]}
            </p>
          </div>
        </div>
      </div>

      {/* Structured Key Highlights Grid (ready to expand with each section's upcoming content) */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        {highlights.map((hl, idx) => (
          <div
            key={hl.title}
            className="rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] p-5 shadow-[0_6px_18px_-8px_rgba(24,37,56,0.08)] dark:shadow-[0_10px_24px_-10px_rgba(0,0,0,0.45)]"
          >
            <span className="text-[12px] font-extrabold tabular-nums text-[#0284C7] dark:text-[#38BDF8]">
              0{idx + 1}
            </span>
            <h2 className="mt-2 text-[16px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              {hl.title}
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.58] font-medium text-[#334155] dark:text-[#CBD5E1]">
              {hl.detail}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
