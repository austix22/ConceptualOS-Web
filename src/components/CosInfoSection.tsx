import { ChevronRight, FileText, HelpCircle } from 'lucide-react';
import type { Language } from '../data/content';
import { INFO_MODAL_COPY, type InfoModalTab } from '../data/info';
import { CosReveal } from './CosReveal';

interface CosInfoSectionProps {
  language: Language;
  onOpenInfoModal: (tab: InfoModalTab) => void;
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
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-14"
    >
      <CosReveal variant="scale" duration={700}>
        <div className="relative overflow-hidden rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_38px_-12px_rgba(24,37,56,0.12)] dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.58)] p-6 sm:p-8 lg:p-9">
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] cos-gradient-flow"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-[320px] h-[320px] rounded-full blur-3xl cos-gradient-bg cos-aurora-drift"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: COS App Icon + Section Title & Subtitle */}
            <CosReveal variant="left" delay={60} className="lg:col-span-5">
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
                  className="text-[clamp(1.65rem,2.6vw,2.15rem)] font-extrabold tracking-tight leading-[1.15] text-[#182538] dark:text-[#F8FAFC]"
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

            {/* Right: Two Interactive COS Settings-Style Action Cards (Acerca de & Preguntas Frecuentes) */}
            <CosReveal
              variant="right"
              delay={120}
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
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
            </CosReveal>
          </div>
        </div>
      </CosReveal>
    </section>
  );
}
