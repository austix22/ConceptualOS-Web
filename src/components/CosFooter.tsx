import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { APP_VERSION, SOCIAL_LINKS, type Language } from '../data/content';
import { INFO_MODAL_COPY, type InfoModalTab } from '../data/info';
import { CosReveal } from './CosReveal';

interface CosFooterProps {
  language: Language;
  onOpenInfoModal: (tab: InfoModalTab) => void;
}

export function CosFooter({ language, onOpenInfoModal }: CosFooterProps) {
  const ui = INFO_MODAL_COPY[language];
  const f = ui.footer;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.supportEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SOCIAL_LINKS.supportEmail}`;
    }
  };

  return (
    <footer className="relative z-10 w-full border-t border-[#E2E8F0] dark:border-white/[0.14] bg-[#FFFFFF]/88 dark:bg-[#181B21]/86 backdrop-blur-md">
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-9 lg:gap-12">
          {/* Brand & Clean Tagline */}
          <CosReveal variant="up" delay={0} className="lg:max-w-[340px] shrink-0">
            <div className="inline-flex items-center gap-2.5">
              <img
                src="./assets/aistudio/cos_app_icon_b6d6363e.png"
                alt="COS Launcher"
                width={32}
                height={32}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-[9px] object-cover ring-1 ring-[#E2E8F0] dark:ring-white/[0.14]"
              />
              <span className="text-[20px] font-extrabold tracking-tight text-[#182538] dark:text-[#F8FAFC]">
                COS Launcher
              </span>
            </div>

            <p
              className="mt-3 text-[16.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1]"
              style={{ textWrap: 'balance' }}
            >
              {f.tagline}
            </p>
          </CosReveal>

          {/* Right Link Columns Distributed Across Full Width */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 lg:gap-14 xl:gap-20">
            {/* Column 2: Quick Section Navigation */}
            <CosReveal variant="up" delay={60}>
              <h3 className="text-[16.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] mb-3">
                {f.exploreTitle}
              </h3>
              <ul className="space-y-2.5 text-[16px] font-medium text-[#334155] dark:text-[#CBD5E1]">
                <li>
                  <a
                    href="#dock"
                    className="hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap"
                  >
                    {f.exploreDock}
                  </a>
                </li>
                <li>
                  <a
                    href="#cos-hub"
                    className="hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap"
                  >
                    {f.exploreHub}
                  </a>
                </li>
                <li>
                  <a
                    href="#pilares"
                    className="hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap"
                  >
                    {f.explorePillars}
                  </a>
                </li>
              </ul>
            </CosReveal>

            {/* Column 3: Project Info, FAQ & Play Store */}
            <CosReveal variant="up" delay={120}>
              <h3 className="text-[16.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] mb-3">
                {f.infoTitle}
              </h3>
              <ul className="space-y-2.5 text-[16px] font-medium text-[#334155] dark:text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoModal('about')}
                    className="hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {ui.tabs.about}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInfoModal('faq')}
                    className="hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {ui.tabs.faq}
                  </button>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap"
                  >
                    <span>{f.playStore}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" strokeWidth={2.2} />
                  </a>
                </li>
              </ul>
            </CosReveal>

            {/* Column 4: Contact (Email + Discord + Ko-fi) */}
            <CosReveal variant="up" delay={180}>
              <h3 className="text-[16.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] mb-3">
                {f.supportTitle}
              </h3>

              {/* Single-line email + inline compact copy icon button */}
              <div className="flex items-center gap-2 mb-3.5">
                <a
                  href={`mailto:${SOCIAL_LINKS.supportEmail}`}
                  className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#182538] dark:text-[#F8FAFC] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8] shrink-0" strokeWidth={2.2} />
                  <span className="truncate">{SOCIAL_LINKS.supportEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? f.copiedEmail : f.copyEmail}
                  title={copied ? f.copiedEmail : f.copyEmail}
                  className="cos-focus-ring inline-flex items-center justify-center h-8 w-8 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] shrink-0 cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#2B3447]"
                >
                  {copied ? (
                    <Check className="w-4 h-4" strokeWidth={2.5} />
                  ) : (
                    <Copy className="w-4 h-4" strokeWidth={2.2} />
                  )}
                </button>
              </div>

              {copied && (
                <p className="text-[15px] font-semibold text-[#0284C7] dark:text-[#38BDF8] -mt-2 mb-2.5">
                  {f.copiedEmail}
                </p>
              )}

              {/* Discord + Ko-fi links */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[16px] font-semibold text-[#334155] dark:text-[#CBD5E1]">
                <a
                  href={SOCIAL_LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] transition-colors whitespace-nowrap shrink-0"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0 text-[#5865F2] dark:text-[#818CF8]"
                  >
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
                  </svg>
                  <span>Discord</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" strokeWidth={2.2} />
                </a>

                <a
                  href={SOCIAL_LINKS.kofi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Ko-fi</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" strokeWidth={2.2} />
                </a>
              </div>
            </CosReveal>
          </div>
        </div>

        {/* Quiet Bottom Copyright & Single Version Reference */}
        <div className="mt-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[15px] font-medium text-[#334155]/85 dark:text-[#CBD5E1]/80">
          <span>© 2026 {f.rights}</span>
          <span className="tabular-nums font-semibold">v{APP_VERSION}</span>
        </div>
      </div>
    </footer>
  );
}
