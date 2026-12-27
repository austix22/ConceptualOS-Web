import { useId } from 'react';

export type CosStickerIconId =
  | 'news'
  | 'achievements'
  | 'store'
  | 'album'
  | 'gamepad'
  | 'settings'
  | 'scraper'
  | 'overlay'
  | 'console'
  | 'brightness'
  | 'volume'
  | 'play'
  | 'allApps';

interface CosStickerIconProps {
  id: CosStickerIconId;
  size?: number;
  className?: string;
}

interface PaletteStop {
  top: string;
  bottom: string;
}

const STICKER_COLORS: Record<CosStickerIconId, PaletteStop> = {
  // Exact COS IconSystem signature colors
  news: { top: '#34D9A6', bottom: '#0CB383' }, // Mint green #10C792
  achievements: { top: '#FBBF24', bottom: '#D97706' }, // Amber gold
  store: { top: '#FB923C', bottom: '#EA580C' }, // Vibrant orange
  album: { top: '#38BDF8', bottom: '#0284C7' }, // Sky blue
  gamepad: { top: '#4ADE80', bottom: '#16A34A' }, // Emerald green
  settings: { top: '#64748B', bottom: '#334155' }, // Cool slate
  scraper: { top: '#9D8FF9', bottom: '#6D5CE7' }, // Signature lilac
  overlay: { top: '#22D3EE', bottom: '#0891B2' }, // Cyan
  console: { top: '#8B5CF6', bottom: '#6D28D9' }, // Indigo-violet
  brightness: { top: '#FBBF24', bottom: '#D97706' }, // Sun amber
  volume: { top: '#38BDF8', bottom: '#0EA5E9' }, // Sky mid
  play: { top: '#38BDF8', bottom: '#0284C7' }, // Sky play
  allApps: { top: '#38BDF8', bottom: '#7C6CF6' }, // Sky -> Lilac
};

/**
 * Official COS Launcher "Sticker Troquelado por Silueta" icon renderer.
 * Faithfully ports the 24x24 silhouette paths, adaptive die-cut rim
 * (#FFFFFF light / #111622 dark), satin vertical gradient, and crisp cutouts
 * from `CosIconSystem.kt`.
 */
export function CosStickerIcon({
  id,
  size = 34,
  className = '',
}: CosStickerIconProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `cos-sticker-grad-${id}-${uid}`;
  const stops = STICKER_COLORS[id];

  return (
    <svg
      width={size}
      height={size}
      viewBox="-1 -1 26 26"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 overflow-visible drop-shadow-[0_3px_5px_rgba(15,23,42,0.18)] dark:drop-shadow-[0_4px_7px_rgba(0,0,0,0.55)] ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="3" x2="12" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stops.top} />
          <stop offset="100%" stopColor={stops.bottom} />
        </linearGradient>
      </defs>

      {id === 'news' && (
        <>
          <g className="cos-sticker-rim">
            <rect x="4" y="4.6" width="16" height="11.8" rx="3.2" />
            <path d="M9.8 15.8L12 19.8L14.2 15.8Z" />
          </g>
          <g fill={`url(#${gradId})`}>
            <rect x="4" y="4.6" width="16" height="11.8" rx="3.2" />
            <path d="M9.8 15.8L12 19.8L14.2 15.8Z" />
          </g>
          <g className="cos-sticker-detail">
            <rect x="6.8" y="8" width="10.4" height="2.1" rx="1.05" />
            <rect x="6.8" y="11.8" width="6.4" height="2.1" rx="1.05" />
          </g>
        </>
      )}

      {id === 'store' && (
        <>
          <g className="cos-sticker-rim">
            <rect x="5" y="8.4" width="14" height="11.2" rx="3.2" />
            <rect x="8.4" y="4.4" width="7.2" height="5.6" rx="2.8" />
          </g>
          <g fill={`url(#${gradId})`}>
            <rect x="5" y="8.4" width="14" height="11.2" rx="3.2" />
            <rect x="8.4" y="4.4" width="7.2" height="5.6" rx="2.8" />
          </g>
          <rect className="cos-sticker-detail" x="10" y="6.2" width="4" height="2.4" rx="1.2" />
          <path
            d="M8.7 11.7C9.4 13.7 10.6 14.6 12 14.6C13.4 14.6 14.6 13.7 15.3 11.7"
            className="cos-sticker-detail-stroke"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {id === 'album' && (
        <>
          <rect x="4.2" y="5.4" width="15.6" height="13.2" rx="3.4" className="cos-sticker-rim" />
          <rect x="4.2" y="5.4" width="15.6" height="13.2" rx="3.4" fill={`url(#${gradId})`} />
          <g className="cos-sticker-detail">
            <circle cx="8.4" cy="9.4" r="1.7" />
            <path d="M6.4 16L10.4 11.8L13.2 14.2L15.6 11.4L17.8 16Z" />
          </g>
        </>
      )}

      {id === 'gamepad' && (
        <>
          <path
            d="M7.4 7.2H16.6C19.4 7.2 20.6 10 20.2 14.6C19.9 17.6 18 18.4 16.2 16.6L14.8 15.2H9.2L7.8 16.6C6 18.4 4.1 17.6 3.8 14.6C3.4 10 4.6 7.2 7.4 7.2Z"
            className="cos-sticker-rim"
          />
          <path
            d="M7.4 7.2H16.6C19.4 7.2 20.6 10 20.2 14.6C19.9 17.6 18 18.4 16.2 16.6L14.8 15.2H9.2L7.8 16.6C6 18.4 4.1 17.6 3.8 14.6C3.4 10 4.6 7.2 7.4 7.2Z"
            fill={`url(#${gradId})`}
          />
          <line
            x1="6.8"
            y1="11.5"
            x2="10.4"
            y2="11.5"
            className="cos-sticker-detail-stroke"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <line
            x1="8.6"
            y1="9.7"
            x2="8.6"
            y2="13.3"
            className="cos-sticker-detail-stroke"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="15.6" cy="10.4" r="1.15" className="cos-sticker-detail" />
          <circle cx="17.4" cy="12.2" r="1.15" className="cos-sticker-detail" />
        </>
      )}

      {id === 'achievements' && (
        <>
          <g className="cos-sticker-rim">
            <rect x="4.2" y="6.2" width="4.2" height="5" rx="2.1" />
            <rect x="15.6" y="6.2" width="4.2" height="5" rx="2.1" />
            <path d="M7 6.4C7 5.4 7.8 4.6 8.8 4.6H15.2C16.2 4.6 17 5.4 17 6.4V9.2C17 11.7 14.8 13.6 12 13.6C9.2 13.6 7 11.7 7 9.2V6.4Z" />
            <rect x="10.4" y="12.6" width="3.2" height="4.8" rx="1.2" />
            <rect x="7.8" y="16.4" width="8.4" height="3" rx="1.5" />
          </g>
          <g fill={`url(#${gradId})`}>
            <rect x="4.2" y="6.2" width="4.2" height="5" rx="2.1" />
            <rect x="15.6" y="6.2" width="4.2" height="5" rx="2.1" />
            <path d="M7 6.4C7 5.4 7.8 4.6 8.8 4.6H15.2C16.2 4.6 17 5.4 17 6.4V9.2C17 11.7 14.8 13.6 12 13.6C9.2 13.6 7 11.7 7 9.2V6.4Z" />
            <rect x="10.4" y="12.6" width="3.2" height="4.8" rx="1.2" />
            <rect x="7.8" y="16.4" width="8.4" height="3" rx="1.5" />
          </g>
          <g className="cos-sticker-detail">
            <rect x="5.45" y="7.45" width="1.65" height="2.45" rx="0.82" />
            <rect x="16.9" y="7.45" width="1.65" height="2.45" rx="0.82" />
            <path d="M9 6.2H15V9.2C15 11.1 13.7 11.9 12 11.9C10.3 11.9 9 11.1 9 9.2V6.2Z" />
          </g>
        </>
      )}

      {id === 'settings' && (
        <>
          <g className="cos-sticker-rim">
            <circle cx="12" cy="12" r="5.6" />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const tx = 12 + Math.cos(rad) * 5.8;
              const ty = 12 + Math.sin(rad) * 5.8;
              return <circle key={deg} cx={tx} cy={ty} r="2.35" />;
            })}
          </g>
          <g fill={`url(#${gradId})`}>
            <circle cx="12" cy="12" r="5.6" />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const tx = 12 + Math.cos(rad) * 5.8;
              const ty = 12 + Math.sin(rad) * 5.8;
              return <circle key={deg} cx={tx} cy={ty} r="2.35" />;
            })}
          </g>
          <circle cx="12" cy="12" r="3" className="cos-sticker-detail" />
        </>
      )}

      {id === 'scraper' && (
        <>
          <path
            d="M7.4 17.8H16.9C19.1 17.8 20.6 16.2 20.6 14.2C20.6 12.4 19.3 10.9 17.6 10.6C17.1 7.6 14.7 5.6 11.8 5.6C9.1 5.6 7 7.3 6.4 9.7C4.6 10.1 3.4 11.6 3.4 13.6C3.4 16 5.1 17.8 7.4 17.8Z"
            className="cos-sticker-rim"
          />
          <path
            d="M7.4 17.8H16.9C19.1 17.8 20.6 16.2 20.6 14.2C20.6 12.4 19.3 10.9 17.6 10.6C17.1 7.6 14.7 5.6 11.8 5.6C9.1 5.6 7 7.3 6.4 9.7C4.6 10.1 3.4 11.6 3.4 13.6C3.4 16 5.1 17.8 7.4 17.8Z"
            fill={`url(#${gradId})`}
          />
          <line
            x1="12"
            y1="9.2"
            x2="12"
            y2="14.6"
            className="cos-sticker-detail-stroke"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M9.5 12.4L12 15L14.5 12.4"
            className="cos-sticker-detail-stroke"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      )}

      {id === 'overlay' && (
        <>
          <rect x="4.4" y="5.4" width="15.2" height="13.2" rx="3.8" className="cos-sticker-rim" />
          <rect x="4.4" y="5.4" width="15.2" height="13.2" rx="3.8" fill={`url(#${gradId})`} />
          <rect x="7.2" y="8.2" width="9.6" height="4.4" rx="1.6" className="cos-sticker-detail" />
          <rect
            x="9"
            y="14"
            width="6"
            height="1.8"
            rx="0.9"
            className="cos-sticker-detail"
            fillOpacity="0.85"
          />
        </>
      )}

      {id === 'console' && (
        <>
          <rect x="3.8" y="6.6" width="16.4" height="10.8" rx="4.8" className="cos-sticker-rim" />
          <rect x="3.8" y="6.6" width="16.4" height="10.8" rx="4.8" fill={`url(#${gradId})`} />
          <g className="cos-sticker-detail">
            <rect x="8.2" y="8.8" width="7.6" height="6.4" rx="1.4" />
            <circle cx="6.2" cy="12" r="1.1" />
            <circle cx="17.8" cy="12" r="1.1" />
          </g>
        </>
      )}

      {id === 'brightness' && (
        <>
          <g className="cos-sticker-rim">
            <circle cx="12" cy="12" r="5.4" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={12 + Math.cos(rad) * 6}
                  cy={12 + Math.sin(rad) * 6}
                  r="1.9"
                />
              );
            })}
          </g>
          <g fill={`url(#${gradId})`}>
            <circle cx="12" cy="12" r="5.4" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={12 + Math.cos(rad) * 6}
                  cy={12 + Math.sin(rad) * 6}
                  r="1.9"
                />
              );
            })}
          </g>
          <circle cx="12" cy="12" r="3" className="cos-sticker-detail" />
        </>
      )}

      {id === 'volume' && (
        <>
          <rect x="4.6" y="5.4" width="14.8" height="13.2" rx="4.2" className="cos-sticker-rim" />
          <rect x="4.6" y="5.4" width="14.8" height="13.2" rx="4.2" fill={`url(#${gradId})`} />
          <path d="M7.4 10.4H9.8L13 8V16L9.8 13.6H7.4V10.4Z" className="cos-sticker-detail" />
          <path
            d="M14.9 9.5C16.2 10.8 16.2 13.2 14.9 14.5"
            className="cos-sticker-detail-stroke"
            strokeWidth="1.7"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {id === 'play' && (
        <>
          <path d="M7.4 5.4L19.2 12L7.4 18.6Z" className="cos-sticker-rim" />
          <path d="M7.4 5.4L19.2 12L7.4 18.6Z" fill={`url(#${gradId})`} />
          <path d="M9.8 9.2L14.8 12L9.8 14.8Z" className="cos-sticker-detail" />
        </>
      )}

      {id === 'allApps' && (
        <>
          <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.2" className="cos-sticker-rim" />
          <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.2" fill={`url(#${gradId})`} />
          <g className="cos-sticker-detail">
            <rect x="7.4" y="7.4" width="3.4" height="3.4" rx="1.2" />
            <rect x="13.2" y="7.4" width="3.4" height="3.4" rx="1.2" />
            <rect x="7.4" y="13.2" width="3.4" height="3.4" rx="1.2" />
            <rect x="13.2" y="13.2" width="3.4" height="3.4" rx="1.2" />
          </g>
        </>
      )}
    </svg>
  );
}
