import { Bluetooth, Check, Gamepad2, Wifi, Volume2 } from 'lucide-react';
import { SHOWCASE_SLIDES, type Language } from '../data/content';
import type { ModuleId } from '../data/modules';
import { CosStickerIcon, type CosStickerIconId } from './CosStickerIcon';

interface CosModulePreviewProps {
  id: ModuleId;
  language: Language;
}

const MODULE_TO_STICKER: Record<ModuleId, CosStickerIconId> = {
  novedades: 'news',
  logros: 'achievements',
  tienda: 'store',
  album: 'album',
  mandos: 'gamepad',
  ajustes: 'settings',
};

export function CosModuleIcon({
  id,
  size = 34,
  className = '',
  animated = true,
}: {
  id: ModuleId;
  size?: number;
  className?: string;
  animated?: boolean;
}) {
  const animClass = animated
    ? id === 'mandos'
      ? 'cos-dock-gamepad'
      : id === 'ajustes'
        ? 'cos-dock-settings'
        : 'cos-dock-scale'
    : '';

  return (
    <CosStickerIcon
      id={MODULE_TO_STICKER[id]}
      size={size}
      className={`${animClass} ${className}`}
    />
  );
}

/**
 * Animated 3D UI preview stage for each of the 6 COS Launcher Dock modules,
 * aligned 1:1 with the real Android app UI and die-cut sticker iconography.
 */
export function CosModulePreview({ id, language }: CosModulePreviewProps) {
  const isEs = language === 'es';

  return (
    <div
      className="group/card relative w-full h-[210px] sm:h-[240px] rounded-[12px] overflow-hidden bg-[#F2F4F8] dark:bg-[#0D101D]/90 border border-[#E2E8F0] dark:border-white/[0.12] flex items-center justify-center select-none"
      style={{ perspective: '950px' }}
    >
      {/* Ambient module aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 dark:opacity-55"
        style={{
          background:
            id === 'novedades'
              ? 'radial-gradient(circle at 75% 25%, rgba(16,199,146,0.22), transparent 64%)'
              : id === 'logros'
                ? 'radial-gradient(circle at 72% 25%, rgba(245,158,11,0.22), transparent 64%)'
                : id === 'tienda'
                  ? 'radial-gradient(circle at 70% 25%, rgba(234,88,12,0.20), transparent 64%)'
                  : id === 'album'
                    ? 'radial-gradient(circle at 50% 25%, rgba(14,165,233,0.24), transparent 66%)'
                    : id === 'mandos'
                      ? 'radial-gradient(circle at 50% 25%, rgba(22,163,74,0.22), transparent 66%)'
                      : 'radial-gradient(circle at 65% 25%, rgba(124,108,246,0.22), transparent 66%)',
        }}
      />

      {id === 'novedades' && (
        <div
          className="relative w-[86%] max-w-[320px] space-y-2.5 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/card:[transform:rotateX(5deg)_rotateY(-6deg)_translateY(-3px)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* YouTube Gaming Channel Header Pill */}
          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-sm">
            <div className="flex items-center gap-2.5">
              <CosStickerIcon id="news" size={24} />
              <span className="text-[12.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                {isEs ? 'Canales de YouTube' : 'YouTube Channels'}
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#D1FAE5] dark:bg-[#10C792]/20 text-[#059669] dark:text-[#34D399] text-[11px] font-bold">
              {isEs ? 'En vivo' : 'Feed'}
            </span>
          </div>

          {/* Video Feed Cards */}
          <div className="rounded-[11px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] p-3 shadow-[0_12px_26px_-10px_rgba(24,37,56,0.16)]">
            <div className="flex items-center gap-3">
              <div className="w-16 h-11 rounded-[8px] bg-gradient-to-br from-[#10C792] to-[#0EA5E9] flex items-center justify-center shrink-0 shadow-xs">
                <CosStickerIcon id="play" size={22} />
              </div>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="h-2.5 w-[92%] rounded-full bg-[#182538]/15 dark:bg-white/20 overflow-hidden relative">
                  <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#10C792]/45 to-transparent cos-shimmer-bar" />
                </div>
                <div className="h-2 w-[66%] rounded-full bg-[#334155]/12 dark:bg-white/12" />
                <div className="flex items-center gap-1.5 pt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10C792]" />
                  <span className="text-[11px] font-semibold text-[#334155] dark:text-[#CBD5E1]">
                    ConceptualOS · Gaming
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {id === 'logros' && (
        <div
          className="relative w-[86%] max-w-[320px] space-y-2.5 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/card:[transform:rotateX(6deg)_rotateY(6deg)_translateY(-3px)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="rounded-[12px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] p-3.5 shadow-[0_12px_28px_-10px_rgba(24,37,56,0.16)]">
            <div className="flex items-center gap-3">
              <div className="cos-float-gentle shrink-0">
                <CosStickerIcon id="achievements" size={38} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-extrabold text-[#182538] dark:text-[#F8FAFC] truncate">
                    RetroAchievements
                  </span>
                  <span className="text-[12.5px] font-extrabold tabular-nums text-[#D97706] dark:text-[#FBBF24]">
                    84%
                  </span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-[#E2E8F0] dark:bg-white/[0.12] overflow-hidden">
                  <div className="relative h-full w-[84%] rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#0EA5E9] overflow-hidden">
                    <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent cos-shimmer-bar" />
                  </div>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11.5px] font-semibold text-[#334155] dark:text-[#CBD5E1] tabular-nums">
                  <span>42 / 50 {isEs ? 'trofeos' : 'trophies'}</span>
                  <span>1,240 pts</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { title: isEs ? 'Completados' : 'Unlocked', val: '42' },
              { title: 'rcheevos', val: 'Sync ON' },
            ].map((stat) => (
              <div
                key={stat.title}
                className="rounded-[9px] bg-[#FFFFFF]/90 dark:bg-[#1E2638]/90 border border-[#E2E8F0] dark:border-white/[0.12] px-3 py-2 flex items-center justify-between text-[11.5px]"
              >
                <span className="font-semibold text-[#334155] dark:text-[#CBD5E1]">{stat.title}</span>
                <span className="font-extrabold text-[#D97706] dark:text-[#FBBF24] tabular-nums">
                  {stat.val}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {id === 'tienda' && (
        <div
          className="relative w-[88%] max-w-[330px] space-y-2.5 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/card:[transform:rotateX(5deg)_rotateY(-5deg)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* C-Shop / iiDB segmented bar */}
          <div className="flex items-center justify-between px-3 py-1.5 rounded-[9px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-xs">
            <div className="flex items-center gap-2">
              <CosStickerIcon id="store" size={22} />
              <span className="text-[12px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                C-Shop · iiDB
              </span>
            </div>
            <span className="text-[11px] font-bold text-[#EA580C] dark:text-[#FB923C]">
              {isEs ? 'Recursos HD' : 'HD Assets'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: isEs ? 'Íconos' : 'Icons', from: '#0EA5E9', to: '#7C6CF6', lift: '-translate-y-0.5 group-hover/card:-translate-y-2' },
              { label: isEs ? 'Carátulas' : 'Covers', from: '#FB923C', to: '#EA580C', lift: '-translate-y-1.5 group-hover/card:-translate-y-3' },
              { label: 'Banners', from: '#38BDF8', to: '#0284C7', lift: '-translate-y-0.5 group-hover/card:-translate-y-1.5' },
            ].map((tile) => (
              <div
                key={tile.label}
                className={`rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] p-2 shadow-[0_10px_22px_-8px_rgba(24,37,56,0.16)] transition-transform duration-300 ${tile.lift}`}
              >
                <div
                  className="w-full h-12 rounded-[7px] flex items-center justify-center"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${tile.from}, ${tile.to})`,
                  }}
                >
                  <CosStickerIcon id="scraper" size={22} />
                </div>
                <p className="mt-2 text-center text-[11.5px] font-bold text-[#182538] dark:text-[#F8FAFC] truncate">
                  {tile.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {id === 'album' && (
        <div
          className="relative w-[88%] max-w-[330px] h-[132px] flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="absolute w-[156px] aspect-[3120/1440] rounded-[9px] overflow-hidden border border-[#E2E8F0] dark:border-white/20 shadow-md -translate-x-12 -rotate-6 scale-90 opacity-85 transition-transform duration-300 group-hover/card:-translate-x-16 group-hover/card:-rotate-10">
            <img
              src={SHOWCASE_SLIDES[1].src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute w-[156px] aspect-[3120/1440] rounded-[9px] overflow-hidden border border-[#E2E8F0] dark:border-white/20 shadow-md translate-x-12 rotate-6 scale-90 opacity-85 transition-transform duration-300 group-hover/card:translate-x-16 group-hover/card:rotate-10">
            <img
              src={SHOWCASE_SLIDES[3].src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 w-[184px] aspect-[3120/1440] rounded-[10px] overflow-hidden ring-2 ring-[#0EA5E9] shadow-[0_14px_28px_-6px_rgba(14,165,233,0.38)] transition-transform duration-300 group-hover/card:scale-105 group-hover/card:-translate-y-1">
            <img
              src={SHOWCASE_SLIDES[0].src}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-1.5 right-1.5 rounded-[6px] bg-white/90 dark:bg-[#1E2638]/90 p-0.5 shadow-xs">
              <CosStickerIcon id="album" size={18} />
            </span>
          </div>
        </div>
      )}

      {id === 'mandos' && (
        <div
          className="relative w-[86%] max-w-[320px] space-y-3 transition-transform duration-300 group-hover/card:[transform:rotateX(6deg)_rotateY(-5deg)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="flex items-center justify-between px-3.5 py-2.5 rounded-[12px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-[0_10px_24px_-8px_rgba(22,163,74,0.2)]">
            <div className="flex items-center gap-3">
              <CosStickerIcon id="gamepad" size={34} className="cos-dock-gamepad" />
              <div>
                <p className="text-[12.5px] font-extrabold text-[#182538] dark:text-[#F8FAFC]">
                  {isEs ? 'Probador de Mandos' : 'Gamepad Tester'}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#16A34A] dark:text-[#4ADE80]">
                  <Bluetooth className="w-3 h-3 text-[#0EA5E9]" strokeWidth={2.4} />
                  <span>{isEs ? 'Conectado · 85%' : 'Connected · 85%'}</span>
                </div>
              </div>
            </div>
            <span className="inline-flex items-center w-8 h-3.5 rounded-[4px] border-[1.5px] border-[#0EA5E9] p-[2px]">
              <span className="h-full w-[85%] rounded-[1.5px] bg-[#16A34A]" />
            </span>
          </div>

          {/* Interactive-style Stick + Face Button Visualizer */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-[9px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.12] p-2 flex items-center justify-center gap-2">
              <span className="w-5 h-5 rounded-full border-2 border-[#0EA5E9]/45 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full cos-gradient-bg translate-x-0.5 -translate-y-0.5" />
              </span>
              <span className="text-[11px] font-extrabold text-[#334155] dark:text-[#CBD5E1]">L3</span>
            </div>
            <div className="rounded-[9px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.12] p-2 flex items-center justify-center gap-1">
              {['A', 'B', 'X', 'Y'].map((btn, i) => (
                <span
                  key={btn}
                  className={`w-4 h-4 rounded-full text-[9.5px] font-black inline-flex items-center justify-center ${
                    i === 0
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#F2F4F8] dark:bg-[#28344B] text-[#334155] dark:text-[#CBD5E1]'
                  }`}
                >
                  {btn}
                </span>
              ))}
            </div>
            <div className="rounded-[9px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.12] p-2 flex items-center justify-center gap-2">
              <span className="w-5 h-5 rounded-full border-2 border-[#7C6CF6]/45 flex items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7C6CF6]" />
              </span>
              <span className="text-[11px] font-extrabold text-[#334155] dark:text-[#CBD5E1]">R3</span>
            </div>
          </div>
        </div>
      )}

      {id === 'ajustes' && (
        <div
          className="relative w-[86%] max-w-[310px] space-y-2 transition-transform duration-300 group-hover/card:[transform:rotateX(5deg)_rotateY(6deg)_translateY(-2px)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-xs">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <CosStickerIcon id="allApps" size={20} />
              <span>{isEs ? 'Diseño: Cuadrícula · XMB' : 'Layout: Grid · XMB'}</span>
            </span>
            <Check className="w-4 h-4 text-[#0EA5E9]" strokeWidth={2.5} />
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-xs">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <Wifi className="w-3.5 h-3.5 text-[#0EA5E9]" strokeWidth={2.4} />
              <span>{isEs ? 'Tema Porcelana / Obsidiana' : 'Porcelain / Obsidian Theme'}</span>
            </span>
            <span className="w-8 h-4.5 rounded-full cos-gradient-bg p-0.5 flex justify-end items-center">
              <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-[#FFFFFF] dark:bg-[#1E2638] border border-[#E2E8F0] dark:border-white/[0.14] shadow-xs">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold text-[#182538] dark:text-[#F8FAFC]">
              <Volume2 className="w-3.5 h-3.5 text-[#7C6CF6]" strokeWidth={2.4} />
              <span>{isEs ? 'Música de fondo (BGM)' : 'Background Music (BGM)'}</span>
            </span>
            <span className="w-8 h-4.5 rounded-full bg-[#E2E8F0] dark:bg-[#28344B] p-0.5 flex items-center transition-colors duration-300 group-hover/card:bg-[#7C6CF6]">
              <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:translate-x-3.5" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
