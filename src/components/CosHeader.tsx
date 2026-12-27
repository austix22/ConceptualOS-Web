import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { COPY, SOCIAL_LINKS, type Language, type ThemeMode } from '../data/content';
import { CosScrollProgressBar } from './CosReveal';

interface CosHeaderProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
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

function YouTubeIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

function KofiIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M3.5 6.5C3.5 5.67157 4.17157 5 5 5H16.5C17.3284 5 18 5.67157 18 6.5V13.25C18 16.4256 15.4256 19 12.25 19H9.25C6.07436 19 3.5 16.4256 3.5 13.25V6.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M18 7.5H19.5C20.8807 7.5 22 8.61929 22 10C22 11.3807 20.8807 12.5 19.5 12.5H18"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M10.75 15.1C10.75 15.1 7.6 13.15 7.6 10.95C7.6 9.85 8.45 9.05 9.45 9.05C10.08 9.05 10.52 9.38 10.75 9.82C10.98 9.38 11.42 9.05 12.05 9.05C13.05 9.05 13.9 9.85 13.9 10.95C13.9 13.15 10.75 15.1 10.75 15.1Z"
        fill="#0EA5E9"
      />
    </svg>
  );
}

export function CosHeader({
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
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
      className={`sticky top-0 z-40 w-full border-b border-[#E2E8F0] dark:border-white/[0.14] bg-[#FFFFFF]/88 dark:bg-[#1E2638]/84 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-260 ${
        isScrolled
          ? 'shadow-[0_8px_24px_-12px_rgba(24,37,56,0.14)] dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.55)]'
          : 'shadow-none'
      }`}
    >
      <div className="w-full h-16 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: COS Launcher icon + name */}
        <a
          href="#/"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="group/brand inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
        >
          <CosLogoMark />
          <span className="text-[15.5px] sm:text-[18px] font-extrabold tracking-tight text-[#182538] dark:text-[#F8FAFC]">
            COS Launcher
          </span>
        </a>

        {/* Right: Language switcher, Light/Dark mode, YouTube channel, Ko-fi profile */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Language Switcher — CosSegmentedTabCapsule style (smooth non-bouncy glide) */}
          <div
            role="group"
            aria-label={t.languageAria}
            className="relative inline-grid grid-cols-2 items-center h-9 p-1 rounded-[8px] bg-[#F2F4F8] dark:bg-[#0D101D]/80 border border-[#E2E8F0] dark:border-white/[0.14]"
          >
            <span
              aria-hidden="true"
              className="cos-segmented-pill pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-[6px] cos-gradient-bg shadow-[0_3px_10px_-2px_rgba(14,165,233,0.45)]"
              style={{
                transform: language === 'en' ? 'translateX(100%)' : 'translateX(0%)',
              }}
            />
            <button
              type="button"
              onClick={() => onChangeLanguage('es')}
              aria-pressed={language === 'es'}
              className={`relative z-10 h-full px-2.5 text-[12px] font-bold whitespace-nowrap shrink-0 rounded-[6px] transition-colors duration-180 cursor-pointer ${
                language === 'es'
                  ? 'text-white'
                  : 'text-[#334155] dark:text-[#CBD5E1] hover:text-[#182538] dark:hover:text-[#F8FAFC]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              aria-pressed={language === 'en'}
              className={`relative z-10 h-full px-2.5 text-[12px] font-bold whitespace-nowrap shrink-0 rounded-[6px] transition-colors duration-180 cursor-pointer ${
                language === 'en'
                  ? 'text-white'
                  : 'text-[#334155] dark:text-[#CBD5E1] hover:text-[#182538] dark:hover:text-[#F8FAFC]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Light / Dark Mode Toggle with rotational icon morph */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? t.themeToLight : t.themeToDark}
            title={isDark ? t.themeToLight : t.themeToDark}
            className="cos-focus-ring relative inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#F2F4F8] dark:bg-[#28344B] text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] transition-[background-color,border-color,transform] duration-180 active:scale-[0.95] cursor-pointer shrink-0 overflow-hidden"
          >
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
          </button>

          {/* Divider */}
          <span
            aria-hidden="true"
            className="hidden sm:block h-5 w-px bg-[#E2E8F0] dark:bg-white/[0.14]"
          />

          {/* YouTube Channel SoftTintedButton (rounded-8px, h-36px, px-14px) */}
          <a
            href={SOCIAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.youtubeAria}
            title={t.youtubeAria}
            className="cos-focus-ring inline-flex items-center justify-center gap-2 h-9 px-2.5 sm:px-[14px] rounded-[8px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors duration-180 hover:bg-[#BAE6FD] dark:hover:bg-[#31405C]"
          >
            <YouTubeIcon />
            <span className="hidden sm:inline">{t.youtubeLabel}</span>
          </a>

          {/* Ko-fi Profile Icon Button */}
          <a
            href={SOCIAL_LINKS.kofi}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.kofiAria}
            title={t.kofiAria}
            className="cos-focus-ring inline-flex items-center justify-center h-9 w-9 rounded-[8px] bg-[#FFFFFF] dark:bg-[#28344B] text-[#182538] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/[0.14] transition-colors duration-180 hover:text-[#0284C7] dark:hover:text-[#38BDF8] shrink-0"
          >
            <KofiIcon />
          </a>
        </div>
      </div>
      <CosScrollProgressBar />
    </header>
  );
}
