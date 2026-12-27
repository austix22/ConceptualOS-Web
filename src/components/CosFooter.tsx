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
    <footer className="relative z-10 w-full border-t border-[#E2E8F0] dark:border-white/[0.14] bg-[#FFFFFF]/88 dark:bg-[#1E2638]/84 backdrop-blur-md">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          {/* Column 1: Brand & Clean Tagline */}
          <CosReveal variant="up" delay={0} className="md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <img
                src="./assets/aistudio/cos_app_icon_b6d6363e.png"
                alt="COS Launcher"
                width={32}
                height={32}
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-[9px] object-cover ring-1 ring-[#E2E8F0] dark:ring-white/[0.14]"
              />
              <span className="text-[17px] font-extrabold tracking-tight text-[#182538] dark:text-[#F8FAFC]">
                COS Launcher
              </span>
            </div>

            <p
              className="mt-3 text-[13.5px] leading-[1.6] font-medium text-[#334155] dark:text-[#CBD5E1] max-w-[38ch]"
              style={{ textWrap: 'balance' }}
            >
              {f.tagline}
            </p>
          </CosReveal>

          {/* Column 2: Essential Information & Download */}
          <CosReveal variant="up" delay={90} className="md:col-span-3">
            <h3 className="text-[13.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] mb-3">
              {f.infoTitle}
            </h3>
            <ul className="space-y-2 text-[13.5px] font-medium text-[#334155] dark:text-[#CBD5E1]">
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
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('support')}
                  className="hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {ui.tabs.support}
                </button>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#0284C7] dark:text-[#38BDF8] hover:underline whitespace-nowrap"
                >
                  <span>{f.downloadLink}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                </a>
              </li>
            </ul>
          </CosReveal>

          {/* Column 3: Direct Support & Single-Line Links */}
          <CosReveal variant="up" delay={180} className="md:col-span-4">
            <h3 className="text-[13.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] mb-3">
              {f.supportTitle}
            </h3>

            {/* Single-line email + inline compact copy icon button */}
            <div className="flex items-center gap-2 mb-3.5">
              <a
                href={`mailto:${SOCIAL_LINKS.supportEmail}`}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#182538] dark:text-[#F8FAFC] hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors truncate"
              >
                <Mail className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8] shrink-0" strokeWidth={2.2} />
                <span className="truncate">{SOCIAL_LINKS.supportEmail}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? f.copiedEmail : f.copyEmail}
                title={copied ? f.copiedEmail : f.copyEmail}
                className="cos-focus-ring inline-flex items-center justify-center h-7 w-7 rounded-[7px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] shrink-0 cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                ) : (
                  <Copy className="w-3.5 h-3.5" strokeWidth={2.2} />
                )}
              </button>
            </div>

            {copied && (
              <p className="text-[12px] font-semibold text-[#0284C7] dark:text-[#38BDF8] -mt-2 mb-2.5">
                {f.copiedEmail}
              </p>
            )}

            {/* Clean Single-Line Channel Links */}
            <div className="flex items-center gap-3 text-[13.5px] font-semibold text-[#334155] dark:text-[#CBD5E1]">
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3 h-3 opacity-70" strokeWidth={2.2} />
              </a>
              <span aria-hidden="true" className="text-[#CBD5E1] dark:text-white/25">
                ·
              </span>
              <a
                href={SOCIAL_LINKS.kofi}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#0284C7] dark:hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Ko-fi</span>
                <ExternalLink className="w-3 h-3 opacity-70" strokeWidth={2.2} />
              </a>
            </div>
          </CosReveal>
        </div>

        {/* Quiet Bottom Copyright & Single Version Reference */}
        <div className="mt-8 pt-6 border-t border-[#E2E8F0] dark:border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] font-medium text-[#334155]/85 dark:text-[#CBD5E1]/80">
          <span>© 2026 {f.rights}</span>
          <span className="tabular-nums font-semibold">v{APP_VERSION}</span>
        </div>
      </div>
    </footer>
  );
}
