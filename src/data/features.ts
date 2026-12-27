import type { Language } from './content';

export const COS_HUB_SCREENSHOT =
  './assets/aistudio/Screenshot_20261222_202357_RetroArch_ff2ef71e.jpg';

export type PillarId = 'gamepad' | 'scraping' | 'rcheevos';

export interface KeyPillarItem {
  id: PillarId;
  category: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export type HubFeatureId =
  | 'quick-controls'
  | 'live-ra'
  | 'guides'
  | 'notes-captures'
  | 'gamepads'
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
      es: 'Control Nativo',
      en: 'Native Input',
    },
    title: {
      es: 'Mando y táctil sin fricción',
      en: 'Seamless Controller & Touch',
    },
    description: {
      es: 'Responde a D-Pad, joysticks y atajos LB/RB con enfoque progresivo y cambio automático al modo táctil.',
      en: 'Built for D-Pad, analog sticks, and LB/RB shortcuts with progressive focus rings and instant touch handoff.',
    },
  },
  {
    id: 'scraping',
    category: {
      es: 'Scraping HD',
      en: 'HD Scraping',
    },
    title: {
      es: 'Arte y metadatos completos',
      en: 'Complete Artwork & Metadata',
    },
    description: {
      es: 'Conecta con ScreenScraper, SteamGridDB e IGDB para obtener carátulas, hero banners y sinopsis.',
      en: 'Connects with ScreenScraper, SteamGridDB, and IGDB to fetch box art, hero banners, and game details.',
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
      es: 'Sincroniza tu cuenta para seguir trofeos, puntos y porcentaje completado en cada título compatible.',
      en: 'Link your account to track trophies, points, and completion percentage across compatible titles.',
    },
  },
];

export const HUB_FEATURES: HubFeatureItem[] = [
  {
    id: 'quick-controls',
    title: {
      es: 'Controles rápidos',
      en: 'Quick Controls',
    },
    description: {
      es: 'Brillo, volumen, Wi-Fi, Bluetooth, No Molestar, Rotación y optimización de RAM al instante.',
      en: 'Instant brightness, volume, Wi-Fi, Bluetooth, DND, Rotation, and one-tap RAM optimization.',
    },
  },
  {
    id: 'live-ra',
    title: {
      es: 'Logros',
      en: 'Trophies',
    },
    description: {
      es: 'Consulta tus logros y avance en RetroAchievements sin pausar ni salir del juego.',
      en: 'Check your RetroAchievements trophies and progress live without leaving your game.',
    },
  },
  {
    id: 'guides',
    title: {
      es: 'Guías',
      en: 'Guides',
    },
    description: {
      es: 'Navegador web integrado para consultar guías, mapas o trucos sobre la partida.',
      en: 'Built-in web browser to look up walkthroughs, maps, or tips right over your session.',
    },
  },
  {
    id: 'notes-captures',
    title: {
      es: 'Notas / Capturas',
      en: 'Notes / Captures',
    },
    description: {
      es: 'Anota recordatorios por título y revisa tus capturas de pantalla recientes.',
      en: 'Jot down game-specific notes and browse your recent device screenshots.',
    },
  },
  {
    id: 'gamepads',
    title: {
      es: 'Mandos',
      en: 'Gamepads',
    },
    description: {
      es: 'Comprueba tus controladores conectados y prueba botones o ejes en vivo.',
      en: 'Inspect connected controllers and test buttons or analog axes on the fly.',
    },
  },
  {
    id: 'stats',
    title: {
      es: 'Estadísticas',
      en: 'Stats',
    },
    description: {
      es: 'Monitorea temperatura de batería y CPU, RAM libre, procesador y tiempo de sesión.',
      en: 'Monitor battery and CPU temperatures, free RAM, SoC processor, and session timer.',
    },
  },
];

export const SECTIONS_COPY = {
  es: {
    pillarsKicker: 'Base del sistema',
    pillarsTitleLead: 'Diseñado como una ',
    pillarsTitleAccent: 'consola real',
    pillarsSubtitle: 'Tres pilares nativos para organizar, vestir y jugar tu biblioteca sin estorbos.',
    hubKicker: 'Overlay en partida',
    hubTitleAccent: 'COS HUB',
    hubTitleTail: ' Overlay',
    hubDescription:
      'Despliega controles rápidos, guías, notas, logros y telemetría encima de cualquier juego sin cerrarlo.',
    hubScreenshotAlt:
      'Captura real de COS HUB Overlay sobre RetroArch mostrando controles rápidos, temperaturas y sesión activa',
    hubCaptionLeft: 'COS HUB sobre RetroArch',
    hubCaptionRight: 'Brillo · Volumen · Accesos · RAM · Herramientas',
  },
  en: {
    pillarsKicker: 'Core Foundation',
    pillarsTitleLead: 'Engineered like a ',
    pillarsTitleAccent: 'real console',
    pillarsSubtitle: 'Three native pillars to organize, enrich, and play your library effortlessly.',
    hubKicker: 'In-Game Overlay',
    hubTitleAccent: 'COS HUB',
    hubTitleTail: ' Overlay',
    hubDescription:
      'Pull up quick controls, guides, notes, trophies, and live telemetry over any game without closing it.',
    hubScreenshotAlt:
      'Real COS HUB Overlay screenshot over RetroArch displaying quick controls, temperatures, and active session',
    hubCaptionLeft: 'COS HUB over RetroArch',
    hubCaptionRight: 'Brightness · Volume · Quick Tiles · RAM · Tools',
  },
} as const;
