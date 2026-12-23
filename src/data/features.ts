import type { Language } from './content';

export const COS_HUB_SCREENSHOT =
  './assets/aistudio/Screenshot_20261222_202357_RetroArch_ff2ef71e.jpg';

export type PillarId = 'gamepad' | 'scraping' | 'rcheevos' | 'overlay';

export interface KeyPillarItem {
  id: PillarId;
  category: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export type HubFeatureId =
  | 'quick-controls'
  | 'live-ra'
  | 'web-search'
  | 'notes-captures'
  | 'stats';

export interface HubFeatureItem {
  id: HubFeatureId;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export const KEY_PILLARS: KeyPillarItem[] = [
  {
    id: 'gamepad',
    category: {
      es: 'Mando Nativo',
      en: 'Native Controller',
    },
    title: {
      es: 'Navegación 100% Gamepad y táctil',
      en: '100% Gamepad & Touch Navigation',
    },
    description: {
      es: 'Diseñado desde cero para responder a D-Pad, joysticks, atajos LB/RB y gestos táctiles con enfoque progresivo y detección automática de entrada.',
      en: 'Built from the ground up for D-Pad, analog sticks, LB/RB shortcuts, and touch gestures with progressive focus rings and instant input switching.',
    },
  },
  {
    id: 'scraping',
    category: {
      es: 'Scraping Automático',
      en: 'Automated Scraping',
    },
    title: {
      es: 'Arte y metadatos en alta calidad',
      en: 'High-Quality Artwork & Metadata',
    },
    description: {
      es: 'Conexión con ScreenScraper, SteamGridDB e IGDB para descargar íconos, fondos, logos y metadata en alta calidad.',
      en: 'Connects with ScreenScraper, SteamGridDB, and IGDB to download high-resolution icons, backdrops, logos, and rich metadata.',
    },
  },
  {
    id: 'rcheevos',
    category: {
      es: 'RetroAchievements',
      en: 'RetroAchievements',
    },
    title: {
      es: 'Motor rcheevos integrado',
      en: 'Built-in rcheevos Engine',
    },
    description: {
      es: 'Integración con RetroAchievements utilizando el motor rcheevos para consultar tus logros, puntos y avance en tiempo real.',
      en: 'Native RetroAchievements integration powered by the rcheevos engine to track your trophies, points, and progress.',
    },
  },
  {
    id: 'overlay',
    category: {
      es: 'COS HUB',
      en: 'COS HUB',
    },
    title: {
      es: 'Overlay durante las partidas',
      en: 'In-Game Quick Overlay',
    },
    description: {
      es: 'Overlay durante las partidas para accesos rápidos y controles del dispositivo sin pausar ni salir del juego.',
      en: 'In-game overlay for instant shortcuts and device controls without pausing or leaving your session.',
    },
  },
];

export const HUB_FEATURES: HubFeatureItem[] = [
  {
    id: 'quick-controls',
    title: {
      es: 'Controles Rápidos',
      en: 'Quick Controls',
    },
    description: {
      es: 'Deslizadores de brillo y volumen al instante sobre la pantalla de juego.',
      en: 'Instant brightness and volume sliders right over your game screen.',
    },
  },
  {
    id: 'live-ra',
    title: {
      es: 'RetroAchievements en Vivo',
      en: 'Live RetroAchievements',
    },
    description: {
      es: 'Consulta tus logros y progreso en tiempo real sin salir al menú.',
      en: 'Check your trophies and completion progress in real time without returning to the menu.',
    },
  },
  {
    id: 'web-search',
    title: {
      es: 'Búsqueda Web Integrada',
      en: 'Built-in Web Search',
    },
    description: {
      es: 'Realiza búsquedas en internet sin salir del juego.',
      en: 'Search guides, maps, or tips online without leaving your game.',
    },
  },
  {
    id: 'notes-captures',
    title: {
      es: 'Notas de Partida y Capturas',
      en: 'Session Notes & Captures',
    },
    description: {
      es: 'Escribe notas de tus juegos y mira las capturas de pantalla del dispositivo.',
      en: 'Write personal notes for your games and browse your device screenshots anytime.',
    },
  },
  {
    id: 'stats',
    title: {
      es: 'Estadísticas',
      en: 'System Stats',
    },
    description: {
      es: 'Monitorea las temperaturas de tu batería y CPU, memoria RAM disponible y procesador.',
      en: 'Monitor battery and CPU temperatures, available RAM, and processor status live.',
    },
  },
];

export const SECTIONS_COPY = {
  es: {
    pillarsKicker: 'Pilares & Características Clave',
    pillarsTitleLead: 'Pensado para rendir como una ',
    pillarsTitleAccent: 'consola real',
    pillarsSubtitle:
      'Cada capa de COS Launcher combina rendimiento nativo en Android con herramientas clave para organizar y controlar tu biblioteca.',
    overlayAnchorLabel: 'Explorar COS HUB',
    hubKicker: 'Panel Flotante en Partida',
    hubTitleAccent: 'COS HUB',
    hubTitleTail: ' Overlay',
    hubDescription:
      'Despliega un panel rápido flotante sobre cualquier juego sin pausar ni cerrar la partida.',
    hubScreenshotAlt:
      'Captura real de COS HUB Overlay desplegado sobre un juego mostrando brillo, volumen, Wi-Fi, Bluetooth y temperaturas de batería y CPU',
    hubCaptionLeft: 'COS HUB en vivo sobre RetroArch',
    hubCaptionRight: 'Brillo · Volumen · Wi-Fi · Bluetooth · Telemetría',
  },
  en: {
    pillarsKicker: 'Core Pillars & Key Features',
    pillarsTitleLead: 'Engineered to feel like a ',
    pillarsTitleAccent: 'real console',
    pillarsSubtitle:
      'Every layer of COS Launcher pairs native Android speed with essential tools to organize, enrich, and control your library.',
    overlayAnchorLabel: 'Explore COS HUB',
    hubKicker: 'In-Game Floating Panel',
    hubTitleAccent: 'COS HUB',
    hubTitleTail: ' Overlay',
    hubDescription:
      'Pull up a floating quick panel over any game without pausing or closing your session.',
    hubScreenshotAlt:
      'Real screenshot of COS HUB Overlay floating over a game displaying brightness, volume, Wi-Fi, Bluetooth, and battery/CPU temperatures',
    hubCaptionLeft: 'COS HUB live over RetroArch',
    hubCaptionRight: 'Brightness · Volume · Wi-Fi · Bluetooth · Telemetry',
  },
} as const;
