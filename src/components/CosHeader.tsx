import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { COPY, type Language, type ThemeMode } from '../data/content';
import { CosScrollProgressBar } from './CosReveal';

interface CosHeaderProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenKofiModal: () => void;
  onNavigateHome?: () => void;
}

function CosLogoMark() {
  return (
    <img
      src="./assets/aistudio/cos_app_icon_b6d6363e.png"
      alt="COS Launcher"
      width={36}
      height={36}
      referrerPolicy="no-referrer"
      className="w-8 h-8 sm:w-9 sm:h-9 rounded-[9px] sm:rounded-[10px] object-cover shrink-0 shadow-[0_2px_8px_rgba(14,165,233,0.18)] ring-1 ring-[#E2E8F0] dark:ring-white/[0.14] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/brand:scale-[1.06] group-hover/brand:-rotate-3"
    />
  );
}

function KofiIcon() {
  return (
    <svg
      width="17"
      height="17"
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

export function CosHeader({
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
  onOpenKofiModal,
  onNavigateHome,
}: CosHeaderProps) {
  const t = COPY[language].header;
  const isDark = theme === 'dark';
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-[#E2E8F0] dark:border-white/[0.14] bg-[#FFFFFF]/88 dark:bg-[#181B21]/86 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-260 ${
        isScrolled
          ? 'shadow-[0_8px_24px_-12px_rgba(24,37,56,0.14)] dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.55)]'
          : 'shadow-none'
      }`}
    >
      <div className="w-full max-w-[1520px] mx-auto h-16 px-3 sm:px-8 lg:px-12 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: COS Launcher icon + name */}
        <a
          href="#/"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="group/brand inline-flex items-center gap-1.5 min-[390px]:gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
        >
          <CosLogoMark />
          <span className="text-[16px] min-[390px]:text-[18.5px] sm:text-[21px] font-extrabold tracking-tight text-[#182538] dark:text-[#F8FAFC]">
            COS Launcher
          </span>
        </a>

        {/* Right: Official COS Floating Capsules (Language Capsule, Theme Circle, Ko-fi Capsule) */}
        <div className="flex items-center gap-1.5 min-[390px]:gap-2.5 sm:gap-3 shrink-0">
          {/* Language Switcher — CosSegmentedTabCapsule (CircleShape pill, 38px height, 4px pad, sky-cyan pill) */}
          <div
            role="group"
            aria-label={t.languageAria}
            className="relative inline-grid grid-cols-2 items-center h-[36px] min-[390px]:h-[38px] p-1 rounded-full bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_3px_12px_-2px_rgba(24,37,56,0.08)] dark:shadow-[0_4px_14px_-2px_rgba(0,0,0,0.42)]"
          >
            <span
              aria-hidden="true"
              className="cos-segmented-pill pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] shadow-[0_2px_8px_rgba(14,165,233,0.36)]"
              style={{
                transform: language === 'en' ? 'translateX(100%)' : 'translateX(0%)',
              }}
            />
            <button
              type="button"
              onClick={() => onChangeLanguage('es')}
              aria-pressed={language === 'es'}
              className={`relative z-10 h-full px-2 min-[390px]:px-3.5 text-[13.5px] min-[390px]:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 rounded-full transition-colors duration-180 cursor-pointer ${
                language === 'es'
                  ? 'text-white'
                  : 'text-[#526075] dark:text-[#A3B1C6] hover:text-[#182538] dark:hover:text-[#F8FAFC]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={language === 'en'}
              className={`relative z-10 h-full px-2 min-[390px]:px-3.5 text-[13.5px] min-[390px]:text-[14.5px] font-extrabold tracking-wide whitespace-nowrap shrink-0 rounded-full transition-colors duration-180 cursor-pointer ${
                language === 'en'
                  ? 'text-white'
                  : 'text-[#526075] dark:text-[#A3B1C6] hover:text-[#182538] dark:hover:text-[#F8FAFC]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Light / Dark Mode Circular Capsule — COS Floating Circle Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.themeToLight : t.themeToDark}
            title={isDark ? t.themeToLight : t.themeToDark}
            className="cos-focus-ring relative inline-flex items-center justify-center h-[36px] w-[36px] min-[390px]:h-[38px] min-[390px]:w-[38px] rounded-full bg-[#FFFFFF] dark:bg-[#181B21] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_3px_12px_-2px_rgba(24,37,56,0.08)] dark:shadow-[0_4px_14px_-2px_rgba(0,0,0,0.42)] transition-[background-color,border-color,transform] duration-180 hover:bg-[#E0F2FE]/65 dark:hover:bg-[#22262F] active:scale-[0.95] cursor-pointer shrink-0"
          >
            <span className="relative inline-flex items-center justify-center w-full h-full rounded-full overflow-hidden">
              <Sun
                className={`absolute w-[17px] h-[17px] text-[#38BDF8] transition-[transform,opacity] duration-260 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                }`}
                strokeWidth={2.2}
              />
              <Moon
                className={`absolute w-[17px] h-[17px] text-[#0284C7] transition-[transform,opacity] duration-260 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  isDark ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                }`}
                strokeWidth={2.2}
              />
            </span>
          </button>

          {/* Ko-fi Support Floating Pill — COS SoftTinted Capsule opening support dialog */}
          <button
            type="button"
            onClick={onOpenKofiModal}
            aria-label={t.kofiAria}
            title={t.kofiAria}
            className="cos-focus-ring inline-flex items-center justify-center gap-1.5 h-[36px] w-[36px] min-[390px]:h-[38px] min-[390px]:w-[38px] min-[430px]:w-auto min-[430px]:px-4 rounded-full bg-[#E0F2FE] dark:bg-[#222938] text-[#0284C7] dark:text-[#38BDF8] border border-[#BAE6FD]/90 dark:border-white/[0.14] shadow-[0_3px_12px_-2px_rgba(14,165,233,0.16)] dark:shadow-[0_4px_14px_-2px_rgba(0,0,0,0.42)] text-[15px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,transform] duration-180 hover:bg-[#BAE6FD]/85 dark:hover:bg-[#2B3447] active:scale-[0.96]"
          >
            <KofiIcon />
            <span className="hidden min-[430px]:inline">{t.kofiLabel}</span>
          </button>
        </div>
      </div>
      <CosScrollProgressBar />
    </header>
  );
}
