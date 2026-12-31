import { ArrowLeft, Check } from 'lucide-react';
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
  const bullets = moduleItem.bullets[language];

  return (
    <article
      key={moduleItem.id}
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-20 cos-morph-next"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={onBackHome}
          className="cos-focus-ring inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] text-[15px] font-bold whitespace-nowrap shrink-0 self-start cursor-pointer transition-colors duration-180 hover:bg-[#BAE6FD] dark:hover:bg-[#2B3447]"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.4} />
          <span>{ui.backHome}</span>
        </button>

        <nav
          aria-label={ui.allSectionsLabel}
          className="flex items-center gap-3 overflow-x-auto pb-1.5 md:pb-0 p-1"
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
                className={`cos-focus-ring inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[8px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-180 ${
                  isCurrent
                    ? 'bg-[#FFFFFF] dark:bg-[#181B21] text-[#0284C7] dark:text-[#38BDF8] text-[15.5px] font-extrabold shadow-xs'
                    : 'bg-[#FFFFFF]/65 dark:bg-[#181B21]/55 text-[#334155] dark:text-[#CBD5E1] text-[15px] font-semibold hover:bg-[#FFFFFF] dark:hover:bg-[#181B21]'
                }`}
              >
                <CosModuleIcon id={item.id} size={18} animated={false} />
                <span>{item.name[language]}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_12px_36px_-10px_rgba(24,37,56,0.10)] dark:shadow-[0_18px_44px_-12px_rgba(0,0,0,0.55)] p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-3">
              <CosModuleIcon id={moduleItem.id} size={38} animated={false} />
              <span className="text-[15.5px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                {moduleItem.kicker[language]}
              </span>
            </div>

            <h1 className="text-[clamp(2.1rem,3.8vw,3rem)] font-extrabold tracking-tight leading-[1.12] text-[#182538] dark:text-[#F8FAFC]">
              {moduleItem.name[language]}
            </h1>

            <p className="text-[17px] sm:text-[18px] leading-[1.65] font-medium text-[#334155] dark:text-[#CBD5E1]">
              {moduleItem.teaser[language]}
            </p>

            <ul className="space-y-2.5 pt-1">
              {bullets.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-[16.5px] font-semibold text-[#182538] dark:text-[#F8FAFC]"
                >
                  <Check className="w-4.5 h-4.5 text-[#0EA5E9] shrink-0" strokeWidth={2.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <CosModulePreview id={moduleItem.id} language={language} />
          </div>
        </div>
      </div>
    </article>
  );
}
