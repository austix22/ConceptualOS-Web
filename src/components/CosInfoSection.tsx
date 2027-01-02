import { ChevronRight, ExternalLink, FileText, HelpCircle } from 'lucide-react';
import { SOCIAL_LINKS, type Language } from '../data/content';
import { INFO_MODAL_COPY, type InfoModalTab } from '../data/info';
import { CosReveal } from './CosReveal';

interface CosInfoSectionProps {
  language: Language;
  onOpenInfoModal: (tab: InfoModalTab) => void;
}

function KofiCupIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M3.5 6.5C3.5 5.67157 4.17157 5 5 5H16.5C17.3284 5 18 5.67157 18 6.5V13.25C18 16.4256 15.4256 19 12.25 19H9.25C6.07436 19 3.5 16.4256 3.5 13.25V6.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M18 7.5H19.5C20.8807 7.5 22 8.61929 22 10C22 11.3807 20.8807 12.5 19.5 12.5H18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10.75 15.1C10.75 15.1 7.6 13.15 7.6 10.95C7.6 9.85 8.45 9.05 9.45 9.05C10.08 9.05 10.52 9.38 10.75 9.82C10.98 9.38 11.42 9.05 12.05 9.05C13.05 9.05 13.9 9.85 13.9 10.95C13.9 13.15 10.75 15.1 10.75 15.1Z"
        className="fill-[#7C6CF6] dark:fill-[#A78BFA]"
      />
    </svg>
  );
}

/**
 * Clean COS Launcher Info & FAQ section card matching the dock module showcase style.
 */
export function CosInfoSection({ language, onOpenInfoModal }: CosInfoSectionProps) {
  const ui = INFO_MODAL_COPY[language];

  return (
    <section
      id="info"
      aria-labelledby="cos-closing-cta-heading"
      className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 pt-2 pb-12 sm:pb-16"
    >
      <CosReveal variant="scale" duration={700}>
        <div className="relative overflow-hidden rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_38px_-12px_rgba(24,37,56,0.12)] dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.58)] p-4.5 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] cos-gradient-flow"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-28 -top-28 w-[380px] h-[380px] rounded-full cos-aurora-drift"
            style={{
              background:
                'radial-gradient(circle, rgba(56,189,248,0.78), rgba(124,108,246,0.58) 46%, transparent 72%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left: COS App Icon + Section Title & Subtitle */}
            <CosReveal variant="left" delay={60} className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="./assets/aistudio/cos_app_icon_b6d6363e.png"
                  alt=""
                  aria-hidden="true"
                  width={40}
                  height={40}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-[10px] object-cover shrink-0 shadow-[0_4px_12px_rgba(14,165,233,0.2)] ring-1 ring-[#E2E8F0] dark:ring-white/[0.14]"
                />
                <h2
                  id="cos-closing-cta-heading"
                  className="text-[clamp(1.65rem,2.5vw,2.15rem)] font-extrabold tracking-tight leading-[1.15] text-[#182538] dark:text-[#F8FAFC]"
                  style={{ textWrap: 'balance' }}
                >
                  {ui.closing.titleLead}
                  <span className="cos-gradient-text">{ui.closing.titleAccent}</span>
                </h2>
              </div>

              <p className="text-[17px] sm:text-[18px] leading-[1.62] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {ui.closing.subtitle}
              </p>
            </CosReveal>

            {/* Right: Interactive 3-Card Grid (About, FAQ, Ko-fi) */}
            <CosReveal
              variant="right"
              delay={120}
              className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5"
            >
              {/* Card 1: Acerca de */}
              <button
                type="button"
                onClick={() => onOpenInfoModal('about')}
                className="cos-focus-ring group/item text-left rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/80 border border-[#E2E8F0] dark:border-white/[0.12] p-4.5 sm:p-5 flex flex-col justify-between gap-3.5 cursor-pointer transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#FFFFFF] dark:hover:bg-[#22262F] hover:shadow-[0_12px_26px_-10px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)] active:scale-[0.985]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-10 h-10 rounded-[10px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" strokeWidth={2.2} />
                  </span>
                  <ChevronRight
                    className="w-4.5 h-4.5 text-[#64748B] dark:text-[#94A3B8] transition-transform duration-180 group-hover/item:translate-x-0.5 group-hover/item:text-[#0284C7] dark:group-hover/item:text-[#38BDF8]"
                    strokeWidth={2.3}
                  />
                </div>

                <div>
                  <h3 className="text-[19px] font-extrabold text-[#182538] dark:text-[#F8FAFC] group-hover/item:text-[#0284C7] dark:group-hover/item:text-[#38BDF8] transition-colors">
                    {ui.tabs.about}
                  </h3>
                  <p className="mt-1.5 text-[16px] sm:text-[16.5px] leading-[1.55] font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {ui.closing.aboutSummary}
                  </p>
                </div>
              </button>

              {/* Card 2: Preguntas Frecuentes */}
              <button
                type="button"
                onClick={() => onOpenInfoModal('faq')}
                className="cos-focus-ring group/item text-left rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/80 border border-[#E2E8F0] dark:border-white/[0.12] p-4.5 sm:p-5 flex flex-col justify-between gap-3.5 cursor-pointer transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#FFFFFF] dark:hover:bg-[#22262F] hover:shadow-[0_12px_26px_-10px_rgba(15,23,42,0.14)] dark:hover:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)] active:scale-[0.985]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-10 h-10 rounded-[10px] bg-[#D1FAE5] dark:bg-[#10B981]/20 text-[#059669] dark:text-[#34D399] inline-flex items-center justify-center shrink-0">
                    <HelpCircle className="w-5 h-5" strokeWidth={2.2} />
                  </span>
                  <ChevronRight
                    className="w-4.5 h-4.5 text-[#64748B] dark:text-[#94A3B8] transition-transform duration-180 group-hover/item:translate-x-0.5 group-hover/item:text-[#059669] dark:group-hover/item:text-[#34D399]"
                    strokeWidth={2.3}
                  />
                </div>

                <div>
                  <h3 className="text-[19px] font-extrabold text-[#182538] dark:text-[#F8FAFC] group-hover/item:text-[#059669] dark:group-hover/item:text-[#34D399] transition-colors">
                    {ui.tabs.faq}
                  </h3>
                  <p className="mt-1.5 text-[16px] sm:text-[16.5px] leading-[1.55] font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {ui.closing.faqSummary}
                  </p>
                </div>
              </button>

              {/* Card 3: Donaciones en Ko-fi */}
              <a
                href={SOCIAL_LINKS.kofi}
                target="_blank"
                rel="noopener noreferrer"
                className="cos-focus-ring group/item text-left rounded-[10px] bg-[#F5F3FF]/80 dark:bg-[#1E1B32]/85 border border-[#DDD6FE]/85 dark:border-[#8B5CF6]/25 p-4.5 sm:p-5 flex flex-col justify-between gap-3.5 cursor-pointer transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#FFFFFF] dark:hover:bg-[#272340] hover:shadow-[0_12px_26px_-10px_rgba(124,108,246,0.2)] dark:hover:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)] active:scale-[0.985]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-10 h-10 rounded-[10px] bg-[#E0F2FE] dark:bg-[#2A2548] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
                    <KofiCupIcon />
                  </span>
                  <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] cos-gradient-bg text-white text-[13.5px] font-bold whitespace-nowrap shrink-0 shadow-[0_3px_10px_rgba(14,165,233,0.28)] transition-transform duration-180 group-hover/item:translate-x-0.5">
                    <span>{ui.closing.kofiAction}</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.3} />
                  </span>
                </div>

                <div>
                  <h3 className="text-[19px] font-extrabold text-[#182538] dark:text-[#F8FAFC] group-hover/item:text-[#7C6CF6] dark:group-hover/item:text-[#A78BFA] transition-colors">
                    {ui.closing.kofiTitle}
                  </h3>
                  <p className="mt-1.5 text-[16px] sm:text-[16.5px] leading-[1.55] font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {ui.closing.kofiSummary}
                  </p>
                </div>
              </a>
            </CosReveal>
          </div>
        </div>
      </CosReveal>
    </section>
  );
}
