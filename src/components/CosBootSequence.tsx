import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Gamepad2, HardDrive, Sparkles, Wifi } from 'lucide-react';
import { COPY, type Language } from '../data/content';

export type BootPhase = 1 | 2 | 3;

interface CosBootSequenceProps {
  language: Language;
  active: boolean;
  onPhaseChange?: (phase: BootPhase) => void;
  onComplete: () => void;
}

const PHASE1_MS = 1600;
const PHASE2_MS = 1550;
const PHASE3_MS = 1650;

const CONSOLE_CHIPS = [
  { id: 'SNES', threshold: 14, color: '#7C6CF6' },
  { id: 'GBA', threshold: 34, color: '#0EA5E9' },
  { id: 'PSX', threshold: 54, color: '#38BDF8' },
  { id: 'N64', threshold: 74, color: '#10B981' },
  { id: 'PSP', threshold: 90, color: '#0284C7' },
] as const;

const COVER_ASSETS = [
  {
    id: 'chrono',
    title: 'Chrono Quest',
    console: 'SNES',
    threshold: 12,
    from: '#7C6CF6',
    to: '#4F46E5',
  },
  {
    id: 'mindustry',
    title: 'Mindustry',
    console: 'GBA',
    threshold: 30,
    from: '#F59E0B',
    to: '#D97706',
  },
  {
    id: 'supertuxkart',
    title: 'SuperTuxKart',
    console: 'PSX',
    threshold: 50,
    from: '#0EA5E9',
    to: '#2563EB',
  },
  {
    id: 'pixel',
    title: 'Shattered Pixel',
    console: 'N64',
    threshold: 70,
    from: '#10B981',
    to: '#059669',
  },
  {
    id: 'drift',
    title: 'Star Drift',
    console: 'PSP',
    threshold: 86,
    from: '#38BDF8',
    to: '#7C6CF6',
  },
] as const;

export function CosBootSequence({
  language,
  active,
  onPhaseChange,
  onComplete,
}: CosBootSequenceProps) {
  const [phase, setPhase] = useState<BootPhase>(1);
  const [phase1Progress, setPhase1Progress] = useState(0);
  const [phase2Progress, setPhase2Progress] = useState(0);
  const [readyFocusIdx, setReadyFocusIdx] = useState(1);

  const t = COPY[language].intro;

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
    }
  }, [active, onComplete]);

  // Phase 1: Cargando ROMs (0% -> 100%)
  useEffect(() => {
    if (!active || phase !== 1) return;
    let rafId = 0;
    let nextTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / PHASE1_MS);
      const eased = 1 - Math.pow(1 - ratio, 2);
      setPhase1Progress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        nextTimer = window.setTimeout(() => setPhase(2), 160);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(nextTimer);
    };
  }, [active, phase]);

  // Phase 2: Cargando Recursos (3D HD box art & metadata shimmer 0% -> 100%)
  useEffect(() => {
    if (!active || phase !== 2) return;
    let rafId = 0;
    let nextTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / PHASE2_MS);
      const eased = 1 - Math.pow(1 - ratio, 1.9);
      setPhase2Progress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        nextTimer = window.setTimeout(() => setPhase(3), 160);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(nextTimer);
    };
  }, [active, phase]);

  // Phase 3: ¡Juegos Listos! smooth horizontal focus glide -> gentle progressive crossfade to Screenshot 1
  useEffect(() => {
    if (!active || phase !== 3) return;
    setReadyFocusIdx(1);
    const t1 = window.setTimeout(() => setReadyFocusIdx(2), 520);
    const t2 = window.setTimeout(() => setReadyFocusIdx(3), 1060);
    const tEnd = window.setTimeout(() => onComplete(), PHASE3_MS);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(tEnd);
    };
  }, [active, phase, onComplete]);

  const focusedReadyGame = COVER_ASSETS[readyFocusIdx] ?? COVER_ASSETS[2];

  return (
    <div className="relative w-full h-full flex flex-col justify-between bg-[#F2F4F8] dark:bg-[#0D101D] text-[#182538] dark:text-[#F8FAFC] select-none overflow-hidden px-4 sm:px-8 py-3 sm:py-5">
      {/* Subtle Aurora Dot Matrix & Ambient Glow inside Console Screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-55 dark:opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(14,165,233,0.32) 1.2px, transparent 1.2px)',
          backgroundSize: '22px 22px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full blur-3xl opacity-25 dark:opacity-30 transition-all duration-700"
        style={{
          background:
            phase === 1
              ? 'linear-gradient(90deg, #0EA5E9, #7C6CF6)'
              : phase === 2
                ? 'linear-gradient(90deg, #7C6CF6, #38BDF8)'
                : 'linear-gradient(90deg, #10B981, #0EA5E9)',
        }}
      />

      {/* Top Console Status Strip */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <img
            src="./assets/aistudio/cos_app_icon_b6d6363e.png"
            alt=""
            aria-hidden="true"
            width={22}
            height={22}
            referrerPolicy="no-referrer"
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-[6px] object-cover ring-1 ring-[#E2E8F0] dark:ring-white/15"
          />
          <span className="text-[12px] sm:text-[13px] font-extrabold tracking-tight text-[#182538] dark:text-[#F8FAFC]">
            COS Launcher
          </span>
          <span aria-hidden="true" className="text-[#334155]/45 dark:text-[#CBD5E1]/40">
            ·
          </span>
          <span className="text-[11.5px] sm:text-[12.5px] font-bold tabular-nums text-[#0284C7] dark:text-[#38BDF8]">
            {t.stepLabel} {phase} / 3
          </span>
        </div>

        <div className="flex items-center gap-2.5 text-[12px] sm:text-[13px] font-extrabold tabular-nums">
          <span>20:12</span>
          <Wifi className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0EA5E9] dark:text-[#38BDF8]" strokeWidth={2.4} />
          <span className="hidden sm:inline-flex items-center gap-1.5">
            <span className="inline-flex items-center w-5 h-3 rounded-[2.5px] border-[1.5px] border-[#182538]/75 dark:border-[#F8FAFC]/80 p-[1px]">
              <span className="h-full w-[82%] rounded-[1px] bg-[#10B981]" />
            </span>
            <span>84%</span>
          </span>
        </div>
      </div>

      {/* Center Stage — All 3 Phases Stay Mounted & Cross-Morph Progressively (550ms smooth dissolve + gentle centered scale) */}
      <div className="relative z-10 flex-1 my-1">
        {/* PHASE 1: Cargando ROMs */}
        <div
          aria-hidden={phase !== 1}
          className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
            phase === 1
              ? 'opacity-100 scale-100 pointer-events-auto'
              : 'opacity-0 scale-[0.97] pointer-events-none'
          }`}
        >
          <div className="w-full max-w-[660px] flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2.5 mb-2 sm:mb-3">
              <span className="relative inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8] overflow-hidden">
                <HardDrive className="w-4 h-4 sm:w-5 sm:h-5 relative z-10" strokeWidth={2.2} />
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#0EA5E9]/45 to-transparent cos-scan-sweep"
                />
              </span>
              <div className="text-left">
                <h3 className="text-[15px] sm:text-[20px] font-extrabold leading-tight text-[#182538] dark:text-[#F8FAFC]">
                  {t.phase1Title}
                </h3>
                <p className="hidden sm:block text-[12.5px] font-medium text-[#334155] dark:text-[#CBD5E1]">
                  {t.phase1Sub}
                </p>
              </div>
            </div>

            <div className="w-full max-w-[460px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] rounded-[12px] px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-xs">
              <div className="flex items-center justify-between text-[12px] sm:text-[13px] font-bold mb-2">
                <span className="text-[#334155] dark:text-[#CBD5E1] truncate">
                  /storage/emulated/0/Games
                </span>
                <span className="tabular-nums font-extrabold cos-gradient-text shrink-0 ml-2">
                  {phase1Progress}%
                </span>
              </div>
              <div className="relative h-2 sm:h-2.5 w-full rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden">
                <div
                  className="relative h-full rounded-full cos-gradient-bg overflow-hidden transition-[width] duration-75 ease-linear"
                  style={{ width: `${phase1Progress}%` }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent cos-scan-sweep"
                  />
                </div>
              </div>
            </div>

            <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              {CONSOLE_CHIPS.map((chip) => {
                const detected = phase1Progress >= chip.threshold;
                return (
                  <div
                    key={chip.id}
                    data-focused={detected ? 'true' : 'false'}
                    className={`cos-focus-ring inline-flex items-center gap-1.5 h-7 sm:h-8 px-2.5 sm:px-3.5 rounded-[8px] border text-[11.5px] sm:text-[12.5px] font-extrabold transition-[transform,opacity,background-color] duration-240 ${
                      detected
                        ? 'bg-[#FFFFFF] dark:bg-[#1E2638] border-transparent text-[#182538] dark:text-[#F8FAFC] scale-100 opacity-100 shadow-xs'
                        : 'bg-[#FFFFFF]/55 dark:bg-[#1E2638]/45 border-[#E2E8F0] dark:border-white/[0.10] text-[#334155]/65 dark:text-[#CBD5E1]/55 scale-95 opacity-70'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-[3px] shrink-0 transition-opacity"
                      style={{
                        backgroundColor: chip.color,
                        opacity: detected ? 1 : 0.35,
                      }}
                    />
                    <span>{chip.id}</span>
                    {detected && (
                      <Check className="w-3.5 h-3.5 text-[#0EA5E9] dark:text-[#38BDF8]" strokeWidth={2.8} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* PHASE 2: Cargando Recursos (3D HD Box Art & Metadata) */}
        <div
          aria-hidden={phase !== 2}
          className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
            phase === 2
              ? 'opacity-100 scale-100 pointer-events-auto'
              : 'opacity-0 scale-[0.97] pointer-events-none'
          }`}
        >
          <div className="w-full max-w-[760px] flex flex-col items-center text-center">
            <div className="flex items-center gap-2.5 mb-3 sm:mb-4">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-[9px] bg-[#E0F2FE] dark:bg-[#28344B] text-[#0284C7] dark:text-[#38BDF8]">
                <Sparkles className="w-4 h-4" strokeWidth={2.2} />
              </span>
              <div className="text-left">
                <h3 className="text-[15px] sm:text-[19px] font-extrabold leading-tight text-[#182538] dark:text-[#F8FAFC]">
                  {t.phase2Title}{' '}
                  <span className="tabular-nums cos-gradient-text ml-1">
                    {phase2Progress}%
                  </span>
                </h3>
                <p className="hidden sm:block text-[12.5px] font-medium text-[#334155] dark:text-[#CBD5E1]">
                  {t.phase2Sub}
                </p>
              </div>
            </div>

            <div
              className="w-full flex items-center justify-center gap-2.5 sm:gap-4"
              style={{ perspective: '950px' }}
            >
              {COVER_ASSETS.map((card, index) => {
                const loaded = phase2Progress >= card.threshold;
                return (
                  <div
                    key={card.id}
                    data-focused={loaded ? 'true' : 'false'}
                    className={`cos-focus-ring relative w-[58px] sm:w-[104px] md:w-[116px] rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] p-1 sm:p-1.5 shadow-sm transition-[transform,opacity] duration-360 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      index === 4 ? 'hidden sm:block' : ''
                    }`}
                    style={{
                      transform: loaded
                        ? 'rotateY(0deg) rotateX(0deg) translateY(0px)'
                        : 'rotateY(-18deg) rotateX(6deg) translateY(6px)',
                      opacity: loaded ? 1 : 0.55,
                    }}
                  >
                    <div
                      className="relative aspect-[3/4] w-full rounded-[7px] overflow-hidden flex flex-col items-center justify-center p-1.5"
                      style={{
                        backgroundImage: loaded
                          ? `linear-gradient(145deg, ${card.from}, ${card.to})`
                          : undefined,
                      }}
                    >
                      {!loaded && (
                        <div className="absolute inset-0 bg-[#E2E8F0] dark:bg-[#28344B]" />
                      )}

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent cos-cover-glint"
                        style={{ animationDelay: `${index * 160}ms` }}
                      />

                      {loaded && (
                        <div className="relative z-10 text-center text-white">
                          <span className="block text-[11.5px] font-extrabold leading-tight line-clamp-2 drop-shadow-xs">
                            {card.console}
                          </span>
                          <span className="hidden sm:block mt-1 text-[11.5px] font-semibold text-white/90">
                            HD
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-1.5 px-0.5 text-left">
                      {loaded ? (
                        <span className="block text-[11.5px] font-bold text-[#182538] dark:text-[#F8FAFC] truncate">
                          {card.title}
                        </span>
                      ) : (
                        <span className="block h-2.5 w-3/4 rounded-full bg-[#E2E8F0] dark:bg-white/15" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* PHASE 3: ¡Juegos Listos! */}
        <div
          aria-hidden={phase !== 3}
          className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
            phase === 3
              ? 'opacity-100 scale-100 pointer-events-auto'
              : 'opacity-0 scale-[0.97] pointer-events-none'
          }`}
        >
          <div className="w-full max-w-[780px] flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#10B981]" strokeWidth={2.4} />
              <span className="text-[14px] sm:text-[17px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                {t.phase3Title}
              </span>
            </div>

            <div className="inline-flex flex-col items-center mb-2.5 sm:mb-3">
              <div className="px-3.5 py-1 rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-sm">
                <span className="text-[13px] sm:text-[14px] font-extrabold cos-gradient-text whitespace-nowrap">
                  {focusedReadyGame.title}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="w-[11px] h-[5px] -mt-[1px] bg-[#FFFFFF] dark:bg-[#1E2638] [clip-path:polygon(0_0,100%_0,50%_100%)]"
              />
            </div>

            <div className="w-full flex items-center justify-center gap-2.5 sm:gap-4 overflow-hidden py-1.5">
              {COVER_ASSETS.map((game, idx) => {
                const isFocused = idx === readyFocusIdx;
                return (
                  <div
                    key={game.id}
                    data-focused={isFocused ? 'true' : 'false'}
                    className={`cos-focus-ring relative shrink-0 w-[64px] h-[64px] sm:w-[104px] sm:h-[104px] md:w-[116px] md:h-[116px] rounded-[10px] overflow-hidden flex flex-col items-center justify-center p-2 text-white transition-[transform,opacity,box-shadow] duration-320 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      isFocused
                        ? 'scale-[1.09] opacity-100 shadow-[0_12px_26px_-6px_rgba(14,165,233,0.38)] z-10'
                        : 'scale-[0.94] opacity-70'
                    }`}
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${game.from}, ${game.to})`,
                    }}
                  >
                    <Gamepad2 className="w-5 h-5 sm:w-7 sm:h-7 mb-1 drop-shadow-xs" strokeWidth={2.1} />
                    <span className="hidden sm:block text-[11.5px] font-extrabold leading-tight truncate max-w-full">
                      {game.console}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slim Phase Progress Bar (3 segments) */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#334155] dark:text-[#CBD5E1]">
          <Gamepad2 className="w-3.5 h-3.5 text-[#0EA5E9] dark:text-[#38BDF8]" strokeWidth={2.3} />
          <span className="hidden sm:inline">
            {phase === 1
              ? t.phase1Title
              : phase === 2
                ? t.phase2Title
                : t.phase3Sub}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {([1, 2, 3] as BootPhase[]).map((step) => (
            <span
              key={step}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                step === phase
                  ? 'w-7 cos-gradient-bg'
                  : step < phase
                    ? 'w-3 bg-[#0EA5E9]'
                    : 'w-3 bg-[#CBD5E1] dark:bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
