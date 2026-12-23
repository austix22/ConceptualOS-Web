import {
  Bluetooth,
  Gamepad2,
  Image as ImageIcon,
  Newspaper,
  Settings,
  ShoppingBag,
  Trophy,
  Volume2,
  Wifi,
} from 'lucide-react';
import { SHOWCASE_SLIDES, type Language } from '../data/content';
import type { ModuleId } from '../data/modules';

interface CosModulePreviewProps {
  id: ModuleId;
  language: Language;
  large?: boolean;
}

export function CosModuleIcon({
  id,
  className = 'w-5 h-5',
  animated = true,
}: {
  id: ModuleId;
  className?: string;
  animated?: boolean;
}) {
  const animClass = animated
    ? id === 'mandos'
      ? 'cos-dock-gamepad'
      : id === 'configuracion'
        ? 'cos-dock-settings'
        : 'cos-dock-scale'
    : '';

  switch (id) {
    case 'novedades':
      return <Newspaper className={`${className} ${animClass}`} strokeWidth={2.2} />;
    case 'logros':
      return <Trophy className={`${className} ${animClass}`} strokeWidth={2.2} />;
    case 'tienda':
      return <ShoppingBag className={`${className} ${animClass}`} strokeWidth={2.2} />;
    case 'galeria':
      return <ImageIcon className={`${className} ${animClass}`} strokeWidth={2.2} />;
    case 'mandos':
      return <Gamepad2 className={`${className} ${animClass}`} strokeWidth={2.2} />;
    case 'configuracion':
      return <Settings className={`${className} ${animClass}`} strokeWidth={2.2} />;
  }
}

/**
 * Animated 3D layered preview diorama for each of the 6 COS Launcher dock modules.
 * Adapts cleanly to both compact cards (landing preview) and full-size module detail headers.
 */
export function CosModulePreview({ id, language, large = false }: CosModulePreviewProps) {
  const heightClass = large ? 'h-[240px] sm:h-[280px]' : 'h-[146px]';

  return (
    <div
      className={`relative w-full ${heightClass} rounded-[10px] overflow-hidden bg-[#F2F4F8] dark:bg-[#0D101D]/85 border border-[#E2E8F0] dark:border-white/[0.10] flex items-center justify-center select-none`}
      style={{ perspective: '900px' }}
    >
      {/* Subtle ambient glow matched to module */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-50"
        style={{
          background:
            id === 'novedades'
              ? 'radial-gradient(circle at 75% 25%, rgba(244,63,94,0.18), transparent 62%)'
              : id === 'logros'
                ? 'radial-gradient(circle at 70% 25%, rgba(245,158,11,0.20), transparent 62%)'
                : id === 'tienda'
                  ? 'radial-gradient(circle at 70% 25%, rgba(249,115,22,0.18), transparent 62%)'
                  : id === 'galeria'
                    ? 'radial-gradient(circle at 50% 25%, rgba(14,165,233,0.22), transparent 65%)'
                    : id === 'mandos'
                      ? 'radial-gradient(circle at 50% 30%, rgba(16,185,129,0.20), transparent 65%)'
                      : 'radial-gradient(circle at 65% 25%, rgba(124,108,246,0.22), transparent 65%)',
        }}
      />

      {id === 'novedades' && (
        <div
          className="relative w-[84%] max-w-[300px] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/card:[transform:rotateX(6deg)_rotateY(-7deg)_translateY(-3px)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Back stacked feed card */}
          <div className="mx-3 h-7 rounded-t-[9px] bg-[#FFFFFF]/70 dark:bg-[#1E2638]/70 border border-b-0 border-[#E2E8F0] dark:border-white/[0.12] -mb-2 transition-transform duration-300 group-hover/card:-translate-y-1.5" />
          {/* Foreground animated news card */}
          <div className="relative rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] p-3 shadow-[0_10px_24px_-8px_rgba(24,37,56,0.14)]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-[6px] bg-[#FFE4E6] dark:bg-[#F43F5E]/20 text-[#F43F5E] inline-flex items-center justify-center">
                  <Newspaper className="w-3.5 h-3.5" strokeWidth={2.2} />
                </span>
                <span className="text-[12px] font-bold text-[#182538] dark:text-[#F8FAFC]">
                  {language === 'es' ? 'Canal COS' : 'COS Feed'}
                </span>
              </div>
              <span className="text-[11.5px] font-semibold text-[#F43F5E] tabular-nums">
                {language === 'es' ? 'Hoy' : 'Today'}
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2.5 w-[88%] rounded-full bg-[#182538]/15 dark:bg-white/20 overflow-hidden relative">
                <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#F43F5E]/40 to-transparent cos-shimmer-bar" />
              </div>
              <div className="h-2 w-[64%] rounded-full bg-[#334155]/12 dark:bg-white/12" />
            </div>
          </div>
        </div>
      )}

      {id === 'logros' && (
        <div
          className="relative w-[84%] max-w-[300px] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/card:[transform:rotateX(7deg)_rotateY(7deg)_translateY(-3px)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] p-3 shadow-[0_10px_24px_-8px_rgba(24,37,56,0.14)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#F59E0B] to-[#F97316] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(245,158,11,0.32)] cos-float-gentle">
                <Trophy className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
                    RetroAchievements
                  </span>
                  <span className="text-[12px] font-extrabold tabular-nums text-[#D97706] dark:text-[#FBBF24]">
                    78%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden">
                  <div className="relative h-full w-[78%] rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#0EA5E9] overflow-hidden">
                    <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent cos-shimmer-bar" />
                  </div>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11.5px] font-semibold text-[#334155] dark:text-[#CBD5E1] tabular-nums">
                  <span>39 / 50</span>
                  <span>+420 pts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {id === 'tienda' && (
        <div
          className="relative flex items-center justify-center gap-2.5 w-[86%] max-w-[310px] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/card:[transform:rotateX(6deg)_rotateY(-6deg)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {[
            { from: '#0EA5E9', to: '#7C6CF6', lift: 'group-hover/card:-translate-y-2' },
            { from: '#F97316', to: '#F59E0B', lift: 'group-hover/card:-translate-y-3 scale-105' },
            { from: '#38BDF8', to: '#0284C7', lift: 'group-hover/card:-translate-y-1.5' },
          ].map((tile, idx) => (
            <div
              key={idx}
              className={`w-16 h-20 sm:w-[70px] sm:h-[84px] rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] p-1.5 shadow-[0_10px_22px_-8px_rgba(24,37,56,0.16)] transition-transform duration-300 ${tile.lift}`}
            >
              <div
                className="w-full h-11 rounded-[7px] flex items-center justify-center text-white"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${tile.from}, ${tile.to})`,
                }}
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={2.2} />
              </div>
              <div className="mt-2 h-1.5 w-[75%] rounded-full bg-[#182538]/15 dark:bg-white/20" />
              <div className="mt-1 h-1.5 w-[45%] rounded-full bg-[#0EA5E9]/45" />
            </div>
          ))}
        </div>
      )}

      {id === 'galeria' && (
        <div
          className="relative w-[86%] max-w-[300px] h-[96px] flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Left fanned real screenshot */}
          <div className="absolute w-[146px] aspect-[3120/1440] rounded-[8px] overflow-hidden border border-[#E2E8F0] dark:border-white/20 shadow-md -translate-x-10 -rotate-6 scale-90 opacity-85 transition-transform duration-300 group-hover/card:-translate-x-14 group-hover/card:-rotate-10">
            <img
              src={SHOWCASE_SLIDES[1].src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Right fanned real screenshot */}
          <div className="absolute w-[146px] aspect-[3120/1440] rounded-[8px] overflow-hidden border border-[#E2E8F0] dark:border-white/20 shadow-md translate-x-10 rotate-6 scale-90 opacity-85 transition-transform duration-300 group-hover/card:translate-x-14 group-hover/card:rotate-10">
            <img
              src={SHOWCASE_SLIDES[3].src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Center hero screenshot */}
          <div className="relative z-10 w-[166px] aspect-[3120/1440] rounded-[9px] overflow-hidden ring-2 ring-[#0EA5E9] shadow-[0_12px_26px_-6px_rgba(14,165,233,0.35)] transition-transform duration-300 group-hover/card:scale-106 group-hover/card:-translate-y-1">
            <img
              src={SHOWCASE_SLIDES[0].src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {id === 'mandos' && (
        <div
          className="relative flex flex-col items-center justify-center gap-2.5 transition-transform duration-300 group-hover/card:[transform:rotateX(8deg)_rotateY(-6deg)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="relative flex items-center gap-3 px-4 py-2.5 rounded-[12px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_10px_24px_-8px_rgba(16,185,129,0.22)]">
            <div className="w-10 h-10 rounded-[10px] bg-[#D1FAE5] dark:bg-[#10B981]/20 text-[#059669] dark:text-[#34D399] flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 cos-dock-gamepad" strokeWidth={2.2} />
            </div>
            <div className="flex flex-col">
              <span className="text-[12.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                {language === 'es' ? 'Mando activo' : 'Gamepad ready'}
              </span>
              <div className="mt-1 flex items-center gap-2">
                <Bluetooth className="w-3.5 h-3.5 text-[#0EA5E9]" strokeWidth={2.3} />
                <span className="inline-flex items-center w-7 h-3 rounded-[3px] border-[1.5px] border-[#0EA5E9] p-[1.5px]">
                  <span className="h-full w-[82%] rounded-[1px] bg-[#10B981]" />
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11.5px] font-extrabold">
            <span className="px-2 py-0.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] text-[#334155] dark:text-[#CBD5E1]">
              LB
            </span>
            <span className="px-2 py-0.5 rounded-[6px] cos-gradient-bg text-white">
              D-Pad
            </span>
            <span className="px-2 py-0.5 rounded-[6px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] text-[#334155] dark:text-[#CBD5E1]">
              RB
            </span>
          </div>
        </div>
      )}

      {id === 'configuracion' && (
        <div
          className="relative w-[84%] max-w-[290px] space-y-2 transition-transform duration-300 group-hover/card:[transform:rotateX(6deg)_rotateY(7deg)_translateY(-2px)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="flex items-center justify-between px-3 py-2 rounded-[9px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-xs">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <Wifi className="w-3.5 h-3.5 text-[#0EA5E9]" strokeWidth={2.3} />
              <span>Wi-Fi</span>
            </span>
            <span className="w-8 h-4.5 rounded-full cos-gradient-bg p-0.5 flex justify-end items-center">
              <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-[9px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-xs">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <Volume2 className="w-3.5 h-3.5 text-[#7C6CF6]" strokeWidth={2.3} />
              <span>{language === 'es' ? 'Música de fondo' : 'Background audio'}</span>
            </span>
            <span className="w-8 h-4.5 rounded-full bg-[#E2E8F0] dark:bg-[#28344B] p-0.5 flex items-center transition-all duration-300 group-hover/card:bg-[#7C6CF6] group-hover/card:justify-end">
              <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
