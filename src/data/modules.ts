import type { CosStickerIconId } from '../components/CosStickerIcon';
import type { Language } from './content';

export type ModuleId =
  | 'novedades'
  | 'logros'
  | 'tienda'
  | 'album'
  | 'mandos'
  | 'ajustes';

export interface CosModuleItem {
  id: ModuleId;
  stickerId: CosStickerIconId;
  accent: string;
  accentSoftLight: string;
  accentSoftDark: string;
  name: Record<Language, string>;
  kicker: Record<Language, string>;
  teaser: Record<Language, string>;
  bullets: Record<Language, string[]>;
}

export const MODULE_IDS: ModuleId[] = [
  'novedades',
  'logros',
  'tienda',
  'album',
  'mandos',
  'ajustes',
];

export const COS_MODULES: CosModuleItem[] = [
  {
    id: 'novedades',
    stickerId: 'news',
    accent: '#10C792',
    accentSoftLight: '#D1FAE5',
    accentSoftDark: 'rgba(16, 199, 146, 0.16)',
    name: {
      es: 'Novedades',
      en: 'News',
    },
    kicker: {
      es: 'Canales de YouTube · Feed gaming',
      en: 'YouTube Channels · Gaming Feed',
    },
    teaser: {
      es: 'Sigue tus canales de videojuegos y novedades en YouTube directamente desde el launcher.',
      en: 'Follow your favorite gaming YouTube channels and updates right inside the launcher.',
    },
    bullets: {
      es: [
        'Agrega o edita tus canales favoritos',
        'Reproductor integrado adaptado al mando',
        'Resumen diario ordenado sin salir de COS',
      ],
      en: [
        'Add or customize your favorite channels',
        'Built-in player tailored for controller input',
        'Clean daily feed without leaving COS',
      ],
    },
  },
  {
    id: 'logros',
    stickerId: 'achievements',
    accent: '#D97706',
    accentSoftLight: '#FEF3C7',
    accentSoftDark: 'rgba(245, 158, 11, 0.16)',
    name: {
      es: 'Logros',
      en: 'Trophies',
    },
    kicker: {
      es: 'RetroAchievements · Motor rcheevos',
      en: 'RetroAchievements · rcheevos Engine',
    },
    teaser: {
      es: 'Consulta tu perfil de RetroAchievements, puntos acumulados y progreso real por juego.',
      en: 'Track your RetroAchievements profile, total points, and completion progress per game.',
    },
    bullets: {
      es: [
        'Resumen de perfil y puntuación total',
        'Lista de logros desbloqueados y bloqueados',
        'Sincronizado con el overlay en partida',
      ],
      en: [
        'Profile summary and total RA score',
        'Unlocked and remaining trophy list',
        'Synced with the in-game COS HUB overlay',
      ],
    },
  },
  {
    id: 'tienda',
    stickerId: 'store',
    accent: '#EA580C',
    accentSoftLight: '#FFEDD5',
    accentSoftDark: 'rgba(249, 115, 22, 0.16)',
    name: {
      es: 'Tienda',
      en: 'Store',
    },
    kicker: {
      es: 'C-Shop · Recursos iiDB',
      en: 'C-Shop · iiDB Resources',
    },
    teaser: {
      es: 'Descarga íconos, carátulas, hero banners y recursos de la comunidad para vestir tu biblioteca.',
      en: 'Browse C-Shop and iiDB community icons, covers, and hero banners to customize your library.',
    },
    bullets: {
      es: [
        'Explora C-Shop y la base visual iiDB',
        'Descarga directa a tus juegos y consolas',
        'Navegación fluida con D-Pad o tacto',
      ],
      en: [
        'Explore C-Shop and the iiDB visual hub',
        'Direct download for your games and consoles',
        'Smooth D-Pad and touch browsing',
      ],
    },
  },
  {
    id: 'album',
    stickerId: 'album',
    accent: '#0284C7',
    accentSoftLight: '#E0F2FE',
    accentSoftDark: 'rgba(14, 165, 233, 0.18)',
    name: {
      es: 'Álbum',
      en: 'Album',
    },
    kicker: {
      es: 'Capturas de pantalla',
      en: 'Screenshots',
    },
    teaser: {
      es: 'Visualiza las capturas de tus partidas y dispositivo en una cuadrícula limpia con visor ampliado.',
      en: 'Browse your gameplay and device screenshots in a clean grid with fullscreen inspection.',
    },
    bullets: {
      es: [
        'Acceso instantáneo a tus capturas recientes',
        'Visor ampliado con transición suave',
        'También disponible desde COS HUB en partida',
      ],
      en: [
        'Instant access to recent screenshots',
        'Smooth fullscreen lightbox viewer',
        'Also accessible in-game via COS HUB',
      ],
    },
  },
  {
    id: 'mandos',
    stickerId: 'gamepad',
    accent: '#16A34A',
    accentSoftLight: '#DCFCE7',
    accentSoftDark: 'rgba(34, 197, 94, 0.16)',
    name: {
      es: 'Mandos',
      en: 'Controllers',
    },
    kicker: {
      es: 'Probador en vivo · Batería',
      en: 'Live Tester · Battery',
    },
    teaser: {
      es: 'Comprueba en tiempo real joysticks, gatillos, botones y nivel de batería de tus mandos conectados.',
      en: 'Test analog sticks, triggers, buttons, and battery status of connected gamepads in real time.',
    },
    bullets: {
      es: [
        'Probador interactivo de ejes y botones',
        'Detección automática Bluetooth y USB',
        'Lectura de batería en la barra del sistema',
      ],
      en: [
        'Interactive analog stick & button tester',
        'Automatic Bluetooth & USB detection',
        'Live battery gauge in the system bar',
      ],
    },
  },
  {
    id: 'ajustes',
    stickerId: 'settings',
    accent: '#475569',
    accentSoftLight: '#E2E8F0',
    accentSoftDark: 'rgba(148, 163, 184, 0.18)',
    name: {
      es: 'Ajustes',
      en: 'Settings',
    },
    kicker: {
      es: 'Apariencia · Audio · Cuentas',
      en: 'Appearance · Audio · Accounts',
    },
    teaser: {
      es: 'Configura tema Claro u Oscuro, diseño del inicio, música de fondo, copias de seguridad y cuentas.',
      en: 'Customize Light or Dark mode, home layout, background music, backups, and linked accounts.',
    },
    bullets: {
      es: [
        'Diseños Cuadrícula, Vertical (XMB) y Tarjetas',
        'Música de fondo (BGM) y sonidos del sistema',
        'Cuentas RA/SGDB/ScreenScraper y respaldos',
      ],
      en: [
        'Grid, Vertical (XMB), and Card layouts',
        'Background music (BGM) & UI sound effects',
        'RA/SGDB/ScreenScraper accounts & backups',
      ],
    },
  },
];

export const MODULES_UI_COPY = {
  es: {
    sectionKicker: 'Dock de COS Launcher',
    sectionTitle: 'Las 6 secciones del ',
    sectionTitleAccent: 'dock central',
    sectionSubtitle:
      'Toca cualquier ícono del dock para explorar su vista y función real dentro de la app.',
    previewLabel: 'Vista previa',
    backHome: 'Volver',
    allSectionsLabel: 'Dock de COS Launcher',
  },
  en: {
    sectionKicker: 'COS Launcher Dock',
    sectionTitle: 'All 6 modules in the ',
    sectionTitleAccent: 'central dock',
    sectionSubtitle:
      'Select any dock icon to preview its real look and role inside the app.',
    previewLabel: 'Preview',
    backHome: 'Back',
    allSectionsLabel: 'COS Launcher Dock',
  },
} as const;

export function resolveModuleAlias(raw: string): ModuleId | null {
  const normalized = raw.toLowerCase();
  if (normalized === 'galeria') return 'album';
  if (normalized === 'configuracion') return 'ajustes';
  return (MODULE_IDS as string[]).includes(normalized) ? (normalized as ModuleId) : null;
}

export function getModuleById(id: string | null): CosModuleItem | null {
  if (!id) return null;
  const resolved = resolveModuleAlias(id);
  if (!resolved) return null;
  return COS_MODULES.find((m) => m.id === resolved) ?? null;
}
