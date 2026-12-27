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
      es: 'Fondo dinámico, dock central flotante y acceso directo a tu partida.',
      en: 'Dynamic game backdrop, central floating dock, and instant launch.',
    },
    alt: {
      es: 'Captura de pantalla de COS Launcher en Inicio en modo claro',
      en: 'COS Launcher screenshot of Home in light mode',
    },
  },
  {
    id: 'home-dark-xmb',
    src: './assets/aistudio/Screenshot_20261222_201246_COS_Launcher_d786ae8c.jpg',
    title: {
      es: 'Diseño Vertical · Modo Oscuro',
      en: 'Vertical Layout · Dark Mode',
    },
    subtitle: {
      es: 'Lista vertical en lienzo Obsidiana con cuadrícula Aurora animada.',
      en: 'Vertical list on Obsidian canvas with animated Aurora dot grid.',
    },
    alt: {
      es: 'Captura de pantalla de COS Launcher en modo oscuro con diseño vertical',
      en: 'COS Launcher screenshot in dark mode with vertical layout',
    },
  },
  {
    id: 'all-software',
    src: './assets/aistudio/Screenshot_20261222_201258_COS_Launcher_e93d2c34.jpg',
    title: {
      es: 'Todos los programas',
      en: 'All Software',
    },
    subtitle: {
      es: 'Filtra por plataforma y ordena toda tu biblioteca en segundos.',
      en: 'Filter by platform and sort your entire library in seconds.',
    },
    alt: {
      es: 'Captura de pantalla de la vista Todos los programas en COS Launcher',
      en: 'COS Launcher screenshot of the All Software view',
    },
  },
  {
    id: 'collection-consoles',
    src: './assets/aistudio/Screenshot_20261222_201310_COS_Launcher_5c23a7ed.jpg',
    title: {
      es: 'Colección',
      en: 'Collection',
    },
    subtitle: {
      es: 'Juegos de Android y consolas clasificados de forma clara.',
      en: 'Android games and consoles neatly grouped by platform.',
    },
    alt: {
      es: 'Captura de pantalla de la sección Colección en COS Launcher',
      en: 'COS Launcher screenshot of the Collection view',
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
      kicker: `Android 9.0+ · v${APP_VERSION} · Gratis (4 consolas)`,
      headlineLead: 'Tu experiencia de consola en ',
      headlineAccent: 'Android',
      description:
        'Organiza tus juegos, consolas y emuladores en una interfaz limpia y rápida, lista para usar con mando o pantalla táctil.',
      downloadCta: 'Descargar en Google Play',
      infoCta: 'Acerca de y FAQ',
    },
    showcase: {
      prevSlide: 'Captura anterior',
      nextSlide: 'Siguiente captura',
      pauseAuto: 'Pausar rotación automática',
      playAuto: 'Reanudar rotación automática',
      expandView: 'Ampliar',
      closeModal: 'Cerrar vista ampliada',
      pausedLabel: 'En pausa',
      autoLabel: 'Rotación automática',
      replayIntro: 'Ver intro',
      replayIntroAria: 'Repetir animación de bienvenida',
    },
    intro: {
      welcomeTitle: 'Bienvenido',
      welcomeSub: 'COS Launcher',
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
      kicker: `Android 9.0+ · v${APP_VERSION} · Free (4 consoles)`,
      headlineLead: 'Your console experience on ',
      headlineAccent: 'Android',
      description:
        'Organize your games, consoles, and emulators in a clean, responsive interface ready for both controller and touch.',
      downloadCta: 'Download on Google Play',
      infoCta: 'About & FAQ',
    },
    showcase: {
      prevSlide: 'Previous screenshot',
      nextSlide: 'Next screenshot',
      pauseAuto: 'Pause auto-rotation',
      playAuto: 'Resume auto-rotation',
      expandView: 'Expand',
      closeModal: 'Close expanded view',
      pausedLabel: 'Paused',
      autoLabel: 'Auto-rotating',
      replayIntro: 'Replay intro',
      replayIntroAria: 'Replay welcome animation',
    },
    intro: {
      welcomeTitle: 'Welcome',
      welcomeSub: 'COS Launcher',
      skipIntro: 'View screenshots',
    },
  },
} as const;
