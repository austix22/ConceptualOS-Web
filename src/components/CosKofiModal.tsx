import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Heart, X } from 'lucide-react';
import { SOCIAL_LINKS, type Language } from '../data/content';

interface CosKofiModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

function KofiCupBadgeIcon() {
  return (
    <svg
      width="22"
      height="22"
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

const KOFI_COPY = {
  es: {
    windowTitle: 'Apoya el proyecto',
    headline: '¿Te gusta COS Launcher?',
    body: 'COS Launcher es un proyecto independiente, ligero y 100 % libre de anuncios. Si disfrutas la app y quieres impulsar nuevas funciones y futuras actualizaciones, puedes invitar un café en Ko-fi.',
    noteTitle: 'ko-fi.com/austix',
    noteSubtitle: 'Apoyo voluntario directo al desarrollador · Sin suscripción',
    closeBtn: 'Cerrar',
    donateBtn: 'Donar en Ko-fi',
    closeAria: 'Cerrar ventana de apoyo',
  },
  en: {
    windowTitle: 'Support the project',
    headline: 'Enjoying COS Launcher?',
    body: 'COS Launcher is an independent, lightweight, and 100% ad-free project. If you enjoy using it and want to support new features and future updates, you can buy a coffee on Ko-fi.',
    noteTitle: 'ko-fi.com/austix',
    noteSubtitle: 'Direct voluntary support for the developer · No subscription',
    closeBtn: 'Close',
    donateBtn: 'Donate on Ko-fi',
    closeAria: 'Close support dialog',
  },
} as const;

export function CosKofiModal({ isOpen, language, onClose }: CosKofiModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  const t = KOFI_COPY[language];
  const durationClass = isOpen ? 'duration-[320ms]' : 'duration-[260ms]';

  return createPortal(
    <div
      role="dialog"
      aria-modal={isOpen}
      aria-hidden={!isOpen}
      aria-label={t.windowTitle}
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-[opacity,backdrop-filter] ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
        isOpen
          ? 'opacity-100 backdrop-blur-md bg-[#0D101D]/65 pointer-events-auto'
          : 'opacity-0 backdrop-blur-none bg-[#0D101D]/0 pointer-events-none'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[560px] rounded-[18px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.48)] overflow-hidden transition-[transform,opacity] ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.96]'
        }`}
      >
        {/* Window Title Bar */}
        <div className="h-16 px-6 border-b border-[#E2E8F0] dark:border-white/[0.14] flex items-center justify-between gap-3 bg-[#F8FAFC] dark:bg-[#151B2B]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-full bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
              <KofiCupBadgeIcon />
            </span>
            <h2 className="text-[20px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
              {t.windowTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="cos-focus-ring inline-flex items-center justify-center h-10 w-10 rounded-full bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C] shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={2.4} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <h3 className="text-[20px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
              {t.headline}
            </h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.68] font-medium text-[#334155] dark:text-[#CBD5E1]">
              {t.body}
            </p>
          </div>

          <div className="rounded-[12px] bg-[#F2F4F8] dark:bg-[#0D101D]/70 border border-[#E2E8F0] dark:border-white/[0.12] px-4 py-3.5 flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-full bg-[#EDE9FE] dark:bg-[#7C6CF6]/20 text-[#7C6CF6] dark:text-[#A78BFA] inline-flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 fill-current" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-[15.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
                {t.noteTitle}
              </p>
              <p className="text-[13.5px] font-medium text-[#334155] dark:text-[#CBD5E1] leading-snug mt-0.5">
                {t.noteSubtitle}
              </p>
            </div>
          </div>

          {/* Bottom Action Row */}
          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="cos-focus-ring inline-flex items-center justify-center h-11 px-5 rounded-[10px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] text-[14.5px] font-bold whitespace-nowrap cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
            >
              {t.closeBtn}
            </button>

            <a
              href={SOCIAL_LINKS.kofi}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="cos-focus-ring cos-btn-sheen inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] cos-gradient-bg text-white text-[14.5px] font-bold whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(14,165,233,0.48)] transition-[transform,filter] duration-180 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>{t.donateBtn}</span>
              <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={2.3} />
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
