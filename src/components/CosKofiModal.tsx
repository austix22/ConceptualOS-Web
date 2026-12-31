import { useEffect, useState } from 'react';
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
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isEntered, setIsEntered] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      let raf2 = 0;
      const raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setIsEntered(true);
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    } else {
      setIsEntered(false);
      const timer = window.setTimeout(() => {
        setShouldRender(false);
      }, 240);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousPaddingRight = root.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      root.style.paddingRight = `${scrollbarWidth}px`;
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      root.style.overflow = previousOverflow;
      root.style.paddingRight = previousPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined' || !shouldRender) return null;

  const t = KOFI_COPY[language];
  const durationClass = isEntered ? 'duration-[280ms]' : 'duration-[240ms]';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.windowTitle}
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overscroll-contain bg-[#0B0F17]/74 transition-opacity ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
        isEntered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-[540px] max-h-[90dvh] flex flex-col rounded-[15px] bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.48)] overflow-hidden transition-transform ease-[cubic-bezier(0.4,0,0.2,1)] ${durationClass} ${
          isEntered ? 'translate-y-0 scale-100' : 'translate-y-2 scale-[0.97]'
        }`}
      >
        {/* Top COS Aurora Accent Line */}
        <div
          aria-hidden="true"
          className="shrink-0 h-[3px] w-full cos-gradient-bg"
        />

        {/* Window Title Bar */}
        <div className="shrink-0 h-15 px-5 sm:px-6 border-b border-[#E2E8F0] dark:border-white/[0.14] flex items-center justify-between gap-3 bg-[#F8FAFC] dark:bg-[#14171D]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-[10px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0">
              <KofiCupBadgeIcon />
            </span>
            <h2 className="text-[20px] sm:text-[21px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
              {t.windowTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="cos-focus-ring inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] cursor-pointer transition-colors hover:bg-[#BAE6FD] dark:hover:bg-[#2B3447] shrink-0"
          >
            <X className="w-4.5 h-4.5" strokeWidth={2.4} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-7 space-y-5">
          <div>
            <h3 className="text-[21px] sm:text-[22px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
              {t.headline}
            </h3>
            <p className="mt-2 text-[16.5px] sm:text-[17px] leading-[1.66] font-medium text-[#334155] dark:text-[#CBD5E1]">
              {t.body}
            </p>
          </div>

          <div className="rounded-[10px] bg-[#E7ECF3]/80 dark:bg-[#101216]/80 border border-[#E2E8F0] dark:border-white/[0.12] px-4 py-3.5 flex items-center gap-3.5">
            <span className="w-10 h-10 rounded-[10px] bg-[#EDE9FE] dark:bg-[#7C6CF6]/20 text-[#7C6CF6] dark:text-[#A78BFA] inline-flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 fill-current" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-[16.5px] sm:text-[17px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
                {t.noteTitle}
              </p>
              <p className="text-[14.5px] sm:text-[15px] font-medium text-[#334155] dark:text-[#CBD5E1] leading-snug mt-0.5">
                {t.noteSubtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Official COS Edge-to-Edge Dialog Action Bar */}
        <div className="shrink-0 grid grid-cols-2 h-[52px] sm:h-[54px] border-t border-[#E2E8F0] dark:border-white/[0.14] divide-x divide-[#E2E8F0] dark:divide-white/[0.14]">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center bg-[#FFFFFF] dark:bg-[#181B21] text-[#182538] dark:text-[#F8FAFC] text-[15.5px] sm:text-[16px] font-semibold cursor-pointer transition-colors duration-180 hover:bg-[#E0F2FE]/65 dark:hover:bg-[#222938] hover:text-[#0284C7] dark:hover:text-[#38BDF8]"
          >
            {t.closeBtn}
          </button>

          <a
            href={SOCIAL_LINKS.kofi}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="cos-btn-sheen flex items-center justify-center gap-2 cos-gradient-bg text-white text-[15.5px] sm:text-[16px] font-bold transition-[filter] duration-180 hover:brightness-105"
          >
            <span>{t.donateBtn}</span>
            <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={2.3} />
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
