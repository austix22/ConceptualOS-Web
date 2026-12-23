export type Language = 'es' | 'en';
export type ThemeMode = 'light' | 'dark';

export interface ShowcaseSlide {
  id: string;
  src: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  alt: Record<Language, string>;
}

export const APP_VERSION = '1.2.0';

export const SOCIAL_LINKS = {
  playStore:
    'https://play.google.com/store/apps/details?id=com.austin.conceptualos&pcampaignid=web_share',
  supportEmail: 'conceptualos.dev@gmail.com',
  youtube: 'https://www.youtube.com/@ConceptualOS',
  kofi: 'https://ko-fi.com/austix',
} as const;

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'home-light',
    src: './assets/aistudio/Screenshot_20261222_201229_COS_Launcher_12be15f0.jpg',
    title: {
      es: 'Inicio · Modo Claro',
      en: 'Home · Light Mode',
    },
    subtitle: {
      es: 'Carátulas con fondo dinámico, dock central y navegación fluida.',
      en: 'Dynamic game backdrop, central dock, and fluid navigation.',
    },
    alt: {
      es: 'Captura de pantalla de COS Launcher en la vista Inicio en modo claro mostrando SuperTuxKart',
      en: 'COS Launcher screenshot of the Home view in light mode showcasing SuperTuxKart',
    },
  },
  {
    id: 'home-dark-xmb',
    src: './assets/aistudio/Screenshot_20261222_201246_COS_Launcher_d786ae8c.jpg',
    title: {
      es: 'Vista Vertical · Modo Oscuro',
      en: 'Vertical List · Dark Mode',
    },
    subtitle: {
      es: 'Lienzo Obsidiana con cuadrícula Aurora animada y control directo.',
      en: 'Obsidian canvas with animated Aurora dot grid and direct control.',
    },
    alt: {
      es: 'Captura de pantalla de COS Launcher en modo oscuro con lista vertical y ola Aurora',
      en: 'COS Launcher screenshot in dark mode with vertical list and Aurora wave dot grid',
    },
  },
  {
    id: 'all-software',
    src: './assets/aistudio/Screenshot_20261222_201258_COS_Launcher_e93d2c34.jpg',
    title: {
      es: 'Biblioteca Completa',
      en: 'All Software Library',
    },
    subtitle: {
      es: 'Filtra, ordena y encuentra cualquier juego al instante con mando o tacto.',
      en: 'Filter, sort, and find any game immediately with controller or touch.',
    },
    alt: {
      es: 'Captura de pantalla de COS Launcher en la biblioteca completa mostrando Mindustry',
      en: 'COS Launcher screenshot of the All Software view highlighting Mindustry',
    },
  },
  {
    id: 'collection-consoles',
    src: './assets/aistudio/Screenshot_20261222_201310_COS_Launcher_5c23a7ed.jpg',
    title: {
      es: 'Colección por Consolas',
      en: 'Console Collection',
    },
    subtitle: {
      es: 'Mantén tus juegos de Android y consolas ordenados en un solo espacio.',
      en: 'Keep your Android games and consoles organized in one unified space.',
    },
    alt: {
      es: 'Captura de pantalla de COS Launcher en la sección Colección mostrando la categoría Android',
      en: 'COS Launcher screenshot of the Collection view showing the Android category',
    },
  },
];

export const COPY = {
  es: {
    header: {
      youtubeLabel: 'YouTube',
      youtubeAria: 'Ir al canal de YouTube de ConceptualOS',
      kofiAria: 'Apoyar en Ko-fi',
      themeToDark: 'Cambiar a modo oscuro',
      themeToLight: 'Cambiar a modo claro',
      languageAria: 'Cambiar idioma',
    },
    hero: {
      kicker: `Android 9.0+ · Versión ${APP_VERSION} · Mando y Táctil`,
      headlineLead: 'Mejora tu experiencia de juego en ',
      headlineAccent: 'Android',
      description:
        'COS Launcher te permite organizar todos tus juegos y consolas en un solo lugar para llevar el control completo de tu biblioteca, con una interfaz limpia, rápida y lista para usar.',
      downloadCta: 'Descargar en Google Play',
      infoCta: 'Acerca de y FAQ',
    },
    showcase: {
      prevSlide: 'Captura anterior',
      nextSlide: 'Siguiente captura',
      pauseAuto: 'Pausar rotación automática',
      playAuto: 'Reanudar rotación automática',
      expandView: 'Ampliar captura',
      closeModal: 'Cerrar vista ampliada',
      pausedLabel: 'En pausa',
      autoLabel: 'Rotación automática',
      replayIntro: 'Ver intro',
      replayIntroAria: 'Repetir animación inicial de carga',
    },
    intro: {
      phase1Title: 'Cargando ROMs...',
      phase1Sub: 'Escaneando almacenamiento interno y carpetas de consolas',
      phase2Title: 'Cargando Recursos...',
      phase2Sub: 'Descargando carátulas 3D HD y metadatos de tu biblioteca',
      phase3Title: '¡Juegos Listos!',
      phase3Sub: 'Tu colección está lista para jugar',
      hdArtwork: 'Carátula HD',
      metadataReady: 'Metadatos',
      stepLabel: 'Fase',
      skipIntro: 'Ver capturas',
    },
  },
  en: {
    header: {
      youtubeLabel: 'YouTube',
      youtubeAria: 'Visit the ConceptualOS YouTube channel',
      kofiAria: 'Support on Ko-fi',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      languageAria: 'Switch language',
    },
    hero: {
      kicker: `Android 9.0+ · Version ${APP_VERSION} · Controller & Touch`,
      headlineLead: 'Upgrade your gaming experience on ',
      headlineAccent: 'Android',
      description:
        'COS Launcher lets you organize all your games and consoles in one place so you stay in full control of your library, wrapped in a clean, responsive interface.',
      downloadCta: 'Download on Google Play',
      infoCta: 'About & FAQ',
    },
    showcase: {
      prevSlide: 'Previous screenshot',
      nextSlide: 'Next screenshot',
      pauseAuto: 'Pause auto-rotation',
      playAuto: 'Resume auto-rotation',
      expandView: 'Expand screenshot',
      closeModal: 'Close expanded view',
      pausedLabel: 'Paused',
      autoLabel: 'Auto-rotating',
      replayIntro: 'Replay intro',
      replayIntroAria: 'Replay 3-phase loading animation',
    },
    intro: {
      phase1Title: 'Loading ROMs...',
      phase1Sub: 'Scanning device storage and console directories',
      phase2Title: 'Loading Assets...',
      phase2Sub: 'Downloading 3D HD box art and library metadata',
      phase3Title: 'Games Ready!',
      phase3Sub: 'Your collection is ready to play',
      hdArtwork: 'HD Box Art',
      metadataReady: 'Metadata',
      stepLabel: 'Phase',
      skipIntro: 'View screenshots',
    },
  },
} as const;
