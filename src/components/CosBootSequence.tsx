import { useEffect, useState } from 'react';
import { COPY, type Language } from '../data/content';

interface CosBootSequenceProps {
  language: Language;
  active: boolean;
  onComplete: () => void;
}

const WELCOME_DURATION_MS = 1900;

/**
 * CosBootSequence — Clean animated "Bienvenido" welcome card matching COS Launcher's
 * CosClean (Porcelain / Obsidian) language, followed by a crisp morph into Screenshot 1.
 */
export function CosBootSequence({
  language,
  active,
  onComplete,
}: CosBootSequenceProps) {
  const [entered, setEntered] = useState(false);
  const t = COPY[language].intro;

  useEffect(() => {
    if (!active) {
      setEntered(false);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setEntered(true);
    });

    const timer = window.setTimeout(() => {
      onComplete();
    }, WELCOME_DURATION_MS);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timer);
    };
  }, [active, onComplete]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#F2F4F8] dark:bg-[#0D101D] text-[#182538] dark:text-[#F8FAFC] select-none overflow-hidden px-4 sm:px-8">
      {/* Subtle Aurora Dot Matrix & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 dark:opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(14,165,233,0.34) 1.25px, transparent 1.25px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[420px] h-[220px] rounded-full blur-3xl opacity-25 dark:opacity-35 cos-gradient-bg cos-aurora-drift"
      />

      {/* Animated Welcome Card (CosClean Porcelain / Obsidian + cosFocusRing) */}
      <div
        data-focused={entered ? 'true' : 'false'}
        className={`cos-focus-ring relative z-10 w-full max-w-[380px] rounded-[14px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_18px_44px_-12px_rgba(24,37,56,0.16)] dark:shadow-[0_22px_52px_-12px_rgba(0,0,0,0.65)] px-7 py-6 sm:px-9 sm:py-7 text-center overflow-hidden transition-[opacity,transform] duration-[380ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          entered ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[0.94] translate-y-2'
        }`}
      >
        {/* Top Signature Flowing Gradient Hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[3px] cos-gradient-flow"
        />

        {/* App Icon */}
        <div className="mx-auto mb-3.5 w-12 h-12 sm:w-14 sm:h-14 rounded-[12px] overflow-hidden shadow-[0_8px_20px_-6px_rgba(14,165,233,0.38)] ring-1 ring-[#E2E8F0] dark:ring-white/[0.16] cos-spring-pop">
          <img
            src="./assets/aistudio/cos_app_icon_b6d6363e.png"
            alt="COS Launcher"
            width={56}
            height={56}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Display Hero "Bienvenido" */}
        <h3 className="text-[26px] sm:text-[32px] font-black tracking-tight leading-none cos-gradient-text">
          {t.welcomeTitle}
        </h3>

        <p className="mt-2 text-[13.5px] font-semibold text-[#334155] dark:text-[#CBD5E1]">
          COS Launcher
        </p>

        {/* Signature Gradient Progress Bar synced to welcome duration */}
        <div
          aria-hidden="true"
          className="mt-5 h-[3.5px] w-full rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden"
        >
          <div
            className="h-full w-full cos-gradient-bg cos-progress-fill"
            style={{ animationDuration: `${WELCOME_DURATION_MS}ms` }}
          />
        </div>
      </div>
    </div>
  );
}
