import { ChevronRight, ExternalLink, FileText, HelpCircle } from 'lucide-react';
import { SOCIAL_LINKS, type Language } from '../data/content';
import { INFO_MODAL_COPY, type InfoModalTab } from '../data/info';
import { CosReveal } from './CosReveal';

interface CosInfoSectionProps {
  language: Language;
  onOpenInfoModal: (tab: InfoModalTab) => void;
}

function DiscordIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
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

              {/* Card 3: Canal oficial de Discord */}
              <a
                href={SOCIAL_LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="cos-focus-ring group/item text-left rounded-[10px] bg-[#EEF2FF]/75 dark:bg-[#191D33]/85 border border-[#C7D2FE]/80 dark:border-[#6366F1]/25 p-4.5 sm:p-5 flex flex-col justify-between gap-3.5 cursor-pointer transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#FFFFFF] dark:hover:bg-[#222742] hover:shadow-[0_12px_26px_-10px_rgba(79,70,229,0.18)] dark:hover:shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)] active:scale-[0.985]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="w-10 h-10 rounded-[10px] bg-[#E0E7FF] dark:bg-[#5865F2]/25 text-[#4F46E5] dark:text-[#A5B4FC] inline-flex items-center justify-center shrink-0">
                    <DiscordIcon />
                  </span>
                  <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] bg-[#4F46E5] dark:bg-[#5865F2] text-white text-[13.5px] font-bold whitespace-nowrap shrink-0 shadow-[0_3px_10px_rgba(79,70,229,0.28)] transition-transform duration-180 group-hover/item:translate-x-0.5">
                    <span>{ui.closing.discordAction}</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={2.3} />
                  </span>
                </div>

                <div>
                  <h3 className="text-[19px] font-extrabold text-[#182538] dark:text-[#F8FAFC] group-hover/item:text-[#4F46E5] dark:group-hover/item:text-[#A5B4FC] transition-colors">
                    {ui.closing.discordTitle}
                  </h3>
                  <p className="mt-1.5 text-[16px] sm:text-[16.5px] leading-[1.55] font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {ui.closing.discordSummary}
                  </p>
                </div>
              </a>

              {/* Card 4: Donaciones en Ko-fi */}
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
