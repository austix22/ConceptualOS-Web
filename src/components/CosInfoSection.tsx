import { Coffee, FileText, HelpCircle } from 'lucide-react';
import { APP_VERSION, SOCIAL_LINKS, type Language } from '../data/content';
import { INFO_MODAL_COPY, type InfoModalTab } from '../data/info';
import { CosReveal } from './CosReveal';

interface CosInfoSectionProps {
  language: Language;
  onOpenInfoModal: (tab: InfoModalTab) => void;
}

function PlayStoreIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.52 1.52 0 0 1-.61-1.22V3.034c0-.49.233-.94.61-1.22Zm1.42-.674L16.584 7.77l-2.805 2.805L5.03 1.14Zm13.11 7.515l2.63 1.51c.86.494.86 1.176 0 1.67l-2.63 1.51-3.1-3.1 3.1-3.09ZM5.03 22.86l8.749-9.435 2.805 2.805L5.03 22.86Z" />
    </svg>
  );
}

/**
 * Focused final conversion & community closing banner:
 * - Primary Google Play Store download CTA (4 free consoles, 100% ad-free).
 * - Quick secondary triggers for the unified floating Info modal (About, FAQ, Support).
 */
export function CosInfoSection({ language, onOpenInfoModal }: CosInfoSectionProps) {
  const ui = INFO_MODAL_COPY[language];
  const isEs = language === 'es';

  return (
    <section
      id="info"
      aria-labelledby="cos-closing-cta-heading"
      className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-14 sm:pb-16"
    >
      <CosReveal variant="scale" duration={700}>
        <div className="relative overflow-hidden rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_14px_38px_-12px_rgba(24,37,56,0.12)] dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.58)] p-6 sm:p-8 lg:p-10">
          {/* Top Signature Flowing Gradient Accent Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px] cos-gradient-flow"
          />

          {/* Subtle Drifting Aurora Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-[360px] h-[360px] rounded-full blur-3xl cos-gradient-bg cos-aurora-drift"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
            {/* Left: Closing Value & Trust Metadata */}
            <CosReveal variant="left" delay={110} className="max-w-[600px]">
              <p className="text-[13px] font-semibold text-[#0284C7] dark:text-[#38BDF8] mb-2">
                {isEs
                  ? `Gratis · 4 consolas incluidas · 100 % sin anuncios · v${APP_VERSION}`
                  : `Free · 4 consoles included · 100% ad-free · v${APP_VERSION}`}
              </p>

              <h2
                id="cos-closing-cta-heading"
                className="text-[clamp(1.65rem,3vw,2.3rem)] font-extrabold tracking-tight leading-[1.15] text-[#182538] dark:text-[#F8FAFC]"
                style={{ textWrap: 'balance' }}
              >
                {isEs ? (
                  <>
                    Listo para llevar tu Android a modo{' '}
                    <span className="cos-gradient-text">consola</span>
                  </>
                ) : (
                  <>
                    Ready to turn your Android into a{' '}
                    <span className="cos-gradient-text">console</span>
                  </>
                )}
              </h2>

              <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]">
                {isEs
                  ? 'Compatible con Android 9.0+, consolas portátiles, smartphones, tablets y Android TV con navegación nativa por mando o pantalla táctil.'
                  : 'Compatible with Android 9.0+, handheld consoles, smartphones, tablets, and Android TV with native gamepad and touch navigation.'}
              </p>
            </CosReveal>

            {/* Right: Primary Play Store CTA + Quick Floating Window Triggers */}
            <CosReveal variant="right" delay={200} className="flex flex-col items-start lg:items-end gap-3.5 shrink-0">
              <a
                href={SOCIAL_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="cos-focus-ring cos-btn-sheen inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-[8px] bg-[#0284C7] dark:bg-[#0EA5E9] text-white text-[14px] font-bold whitespace-nowrap shadow-[0_10px_24px_-6px_rgba(2,132,199,0.48)] transition-[background-color,transform,box-shadow] duration-180 hover:-translate-y-0.5 active:scale-[0.98] hover:bg-[#0369A1] dark:hover:bg-[#38BDF8]"
              >
                <PlayStoreIcon />
                <span>{ui.about.downloadAction}</span>
              </a>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('about')}
                  className="cos-focus-ring inline-flex items-center gap-1.5 h-9 px-3 rounded-[8px] bg-[#F2F4F8] dark:bg-[#28344B] text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.12] text-[12.5px] font-bold whitespace-nowrap cursor-pointer transition-[color,transform] duration-180 hover:-translate-y-0.5 active:scale-[0.98] hover:text-[#0284C7] dark:hover:text-[#38BDF8]"
                >
                  <FileText className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#38BDF8]" strokeWidth={2.2} />
                  <span>{ui.tabs.about}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenInfoModal('faq')}
                  className="cos-focus-ring inline-flex items-center gap-1.5 h-9 px-3 rounded-[8px] bg-[#F2F4F8] dark:bg-[#28344B] text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.12] text-[12.5px] font-bold whitespace-nowrap cursor-pointer transition-[color,transform] duration-180 hover:-translate-y-0.5 active:scale-[0.98] hover:text-[#0284C7] dark:hover:text-[#38BDF8]"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={2.2} />
                  <span>{ui.tabs.faq}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenInfoModal('support')}
                  className="cos-focus-ring inline-flex items-center gap-1.5 h-9 px-3 rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] text-[12.5px] font-bold whitespace-nowrap cursor-pointer transition-[background-color,transform] duration-180 hover:-translate-y-0.5 active:scale-[0.98] hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
                >
                  <Coffee className="w-3.5 h-3.5" strokeWidth={2.2} />
                  <span>{ui.tabs.support}</span>
                </button>
              </div>
            </CosReveal>
          </div>
        </div>
      </CosReveal>
    </section>
  );
}
