import type { Language } from './content';

export type ModuleId =
  | 'novedades'
  | 'logros'
  | 'tienda'
  | 'galeria'
  | 'mandos'
  | 'configuracion';

export interface CosModuleItem {
  id: ModuleId;
  accent: string;
  accentSoftLight: string;
  accentSoftDark: string;
  name: Record<Language, string>;
  kicker: Record<Language, string>;
  teaser: Record<Language, string>;
  pageIntro: Record<Language, string>;
  highlights: Record<Language, Array<{ title: string; detail: string }>>;
}

export const MODULE_IDS: ModuleId[] = [
  'novedades',
  'logros',
  'tienda',
  'galeria',
  'mandos',
  'configuracion',
];

export const COS_MODULES: CosModuleItem[] = [
  {
    id: 'novedades',
    accent: '#F43F5E',
    accentSoftLight: '#FFE4E6',
    accentSoftDark: 'rgba(244, 63, 94, 0.16)',
    name: {
      es: 'Novedades',
      en: 'News',
    },
    kicker: {
      es: 'Canales · Actualizaciones',
      en: 'Channels · Updates',
    },
    teaser: {
      es: 'Entérate al instante de actualizaciones, canales y noticias del mundo gaming desde el launcher.',
      en: 'Stay up to date with launcher updates, channels, and gaming news in one stream.',
    },
    pageIntro: {
      es: 'Un espacio dedicado dentro de COS Launcher para seguir canales de noticias, lanzamientos y novedades sin salir de tu consola.',
      en: 'A dedicated space inside COS Launcher to follow news channels, releases, and updates without leaving your console view.',
    },
    highlights: {
      es: [
        {
          title: 'Canales organizados',
          detail: 'Navega por tus fuentes favoritas con control de mando o pantalla táctil.',
        },
        {
          title: 'Lectura limpia',
          detail: 'Tarjetas claras y legibles adaptadas al modo claro y modo oscuro.',
        },
        {
          title: 'Actualizaciones de COS',
          detail: 'Conoce mejoras recientes y nuevas funciones directamente desde Novedades.',
        },
      ],
      en: [
        {
          title: 'Organized channels',
          detail: 'Browse your favorite feeds seamlessly with controller or touch.',
        },
        {
          title: 'Clean reading view',
          detail: 'Sharp, legible cards adapted to both Light Porcelain and Dark Obsidian.',
        },
        {
          title: 'COS updates',
          detail: 'Discover recent improvements and new capabilities right from News.',
        },
      ],
    },
  },
  {
    id: 'logros',
    accent: '#F59E0B',
    accentSoftLight: '#FEF3C7',
    accentSoftDark: 'rgba(245, 158, 11, 0.16)',
    name: {
      es: 'Logros',
      en: 'Achievements',
    },
    kicker: {
      es: 'RetroAchievements · Progreso',
      en: 'RetroAchievements · Progress',
    },
    teaser: {
      es: 'Lleva el seguimiento de tus trofeos, progreso por juego y sincronización con RetroAchievements.',
      en: 'Track your trophies, per-game completion, and RetroAchievements sync.',
    },
    pageIntro: {
      es: 'Visualiza tus logros desbloqueados, puntos acumulados y el avance real de cada juego de tu colección en una vista unificada.',
      en: 'Review your unlocked achievements, total points, and completion progress for every title in your collection from one unified view.',
    },
    highlights: {
      es: [
        {
          title: 'Sincronización con RA',
          detail: 'Conecta tu cuenta de RetroAchievements para consultar tus trofeos al día.',
        },
        {
          title: 'Progreso por título',
          detail: 'Barras de avance y porcentaje completado siempre visibles junto a cada juego.',
        },
        {
          title: 'Historial de desbloqueos',
          detail: 'Repasa tus últimos logros conseguidos con métricas claras y ordenadas.',
        },
      ],
      en: [
        {
          title: 'RA synchronization',
          detail: 'Connect your RetroAchievements account to keep every trophy up to date.',
        },
        {
          title: 'Per-title progress',
          detail: 'Completion bars and percentages visible alongside every game.',
        },
        {
          title: 'Unlock history',
          detail: 'Review your latest unlocked milestones with clean, structured stats.',
        },
      ],
    },
  },
  {
    id: 'tienda',
    accent: '#F97316',
    accentSoftLight: '#FFEDD5',
    accentSoftDark: 'rgba(249, 115, 22, 0.16)',
    name: {
      es: 'Tienda',
      en: 'Store',
    },
    kicker: {
      es: 'Descubrimiento · Recursos',
      en: 'Discovery · Resources',
    },
    teaser: {
      es: 'Explora contenido, complementos y accesos rápidos pensados para expandir tu experiencia.',
      en: 'Explore content, add-ons, and quick access tools built to expand your setup.',
    },
    pageIntro: {
      es: 'Accede de forma directa a recursos compatibles, herramientas y opciones para llevar tu experiencia en COS Launcher más allá.',
      en: 'Direct access to compatible resources, tools, and options designed to expand your COS Launcher setup.',
    },
    highlights: {
      es: [
        {
          title: 'Acceso centralizado',
          detail: 'Encuentra todo sin cambiar de aplicación ni romper la experiencia de consola.',
        },
        {
          title: 'Diseño optimizado para mando',
          detail: 'Navega con D-Pad o joystick con enfoque progresivo y respuesta inmediata.',
        },
        {
          title: '4 consolas gratis incluidas',
          detail: 'Disfruta todas las funciones base sin bloqueos y amplía cuando lo necesites.',
        },
      ],
      en: [
        {
          title: 'Centralized access',
          detail: 'Browse without leaving the launcher or breaking console immersion.',
        },
        {
          title: 'Controller-ready layout',
          detail: 'Navigate via D-Pad or analog stick with smooth progressive focus rings.',
        },
        {
          title: '4 free consoles included',
          detail: 'Use every core feature freely and unlock unlimited consoles when ready.',
        },
      ],
    },
  },
  {
    id: 'galeria',
    accent: '#0EA5E9',
    accentSoftLight: '#E0F2FE',
    accentSoftDark: 'rgba(14, 165, 233, 0.18)',
    name: {
      es: 'Galería',
      en: 'Gallery',
    },
    kicker: {
      es: 'Capturas · Carátulas',
      en: 'Captures · Artwork',
    },
    teaser: {
      es: 'Revisa tus capturas de pantalla, recuerdos de partidas y arte visual en una vista fluida.',
      en: 'Browse your gameplay captures, memories, and visual artwork in a fluid gallery.',
    },
    pageIntro: {
      es: 'Tus capturas de partidas y portadas organizadas con transiciones suaves, vista ampliada y navegación fluida por teclado, mando o tacto.',
      en: 'Your gameplay screenshots and cover art organized with smooth morph transitions and fullscreen inspection.',
    },
    highlights: {
      es: [
        {
          title: 'Álbum de capturas',
          detail: 'Guarda y recorre tus mejores momentos de juego desde el dock central.',
        },
        {
          title: 'Vista ampliada sin cortes',
          detail: 'Abre cualquier imagen con desenfoque de fondo sincronizado y escala suave.',
        },
        {
          title: 'Gestión de portadas',
          detail: 'Personaliza carátulas locales y fondos dinámicos para cada juego.',
        },
      ],
      en: [
        {
          title: 'Capture album',
          detail: 'Keep and revisit your favorite gaming moments right from the central dock.',
        },
        {
          title: 'Seamless fullscreen view',
          detail: 'Inspect any capture with synchronized backdrop blur and smooth scaling.',
        },
        {
          title: 'Artwork management',
          detail: 'Customize local cover art and dynamic backdrops for every title.',
        },
      ],
    },
  },
  {
    id: 'mandos',
    accent: '#10B981',
    accentSoftLight: '#D1FAE5',
    accentSoftDark: 'rgba(16, 185, 129, 0.16)',
    name: {
      es: 'Mandos',
      en: 'Controllers',
    },
    kicker: {
      es: 'Gamepad · Bluetooth · Batería',
      en: 'Gamepad · Bluetooth · Battery',
    },
    teaser: {
      es: 'Control total con mando Bluetooth o USB, nivel de batería real y respuesta háptica precisa.',
      en: 'Full Bluetooth & USB controller navigation, real battery gauge, and tactile haptics.',
    },
    pageIntro: {
      es: 'COS Launcher está diseñado desde cero para sentirse como una consola real: soporte completo de D-Pad, joysticks, atajos LB/RB y lectura de batería.',
      en: 'COS Launcher is engineered from the ground up to feel like a real console: full D-Pad, analog stick, LB/RB shortcuts, and live controller battery.',
    },
    highlights: {
      es: [
        {
          title: 'Detección automática',
          detail: 'Cambia entre modo táctil y modo mando al instante con indicador en barra inferior.',
        },
        {
          title: 'Navegación con límites reales',
          detail: 'Desplazamiento preciso sin saltos inesperados y repetición suave controlada.',
        },
        {
          title: 'Batería del mando en vivo',
          detail: 'Consulta el estado de carga de tu controlador sin salir de la interfaz.',
        },
      ],
      en: [
        {
          title: 'Instant auto-detection',
          detail: 'Switches seamlessly between touch and gamepad mode in the bottom system bar.',
        },
        {
          title: 'Edge-clamped navigation',
          detail: 'Precision movement with controlled auto-repeat and zero accidental wrap-around.',
        },
        {
          title: 'Live controller battery',
          detail: 'Monitor your gamepad charge level directly inside the launcher bar.',
        },
      ],
    },
  },
  {
    id: 'configuracion',
    accent: '#7C6CF6',
    accentSoftLight: '#EDE9FE',
    accentSoftDark: 'rgba(124, 108, 246, 0.18)',
    name: {
      es: 'Configuración',
      en: 'Settings',
    },
    kicker: {
      es: 'Temas · Audio · Conectividad',
      en: 'Themes · Audio · Connectivity',
    },
    teaser: {
      es: 'Personaliza el modo claro u oscuro, música de fondo, Wi-Fi, Bluetooth y diseño del launcher.',
      en: 'Customize light or dark mode, background music, Wi-Fi, Bluetooth, and launcher layout.',
    },
    pageIntro: {
      es: 'Ajusta cada detalle de COS Launcher a tu gusto con un menú lateral claro, transiciones suaves y controles pensados para cualquier tamaño de pantalla.',
      en: 'Tailor every detail of COS Launcher with a crisp sidebar menu, smooth transitions, and controls built for every screen size.',
    },
    highlights: {
      es: [
        {
          title: 'Porcelana y Obsidiana',
          detail: 'Alterna entre modo claro luminoso y modo oscuro cósmico con cuadrícula Aurora.',
        },
        {
          title: 'Sonido y música de fondo',
          detail: 'Personaliza efectos de enfoque, sonidos de borde y ambientación musical.',
        },
        {
          title: 'Conectividad integrada',
          detail: 'Gestiona Wi-Fi, Bluetooth y emuladores sin perder el foco del mando.',
        },
      ],
      en: [
        {
          title: 'Porcelain & Obsidian',
          detail: 'Switch between crisp Light Porcelain and Cosmic Dark Obsidian with Aurora grid.',
        },
        {
          title: 'Audio & background music',
          detail: 'Customize focus sounds, edge feedback, and ambient background music.',
        },
        {
          title: 'Built-in connectivity',
          detail: 'Manage Wi-Fi, Bluetooth, and emulator setup without leaving controller flow.',
        },
      ],
    },
  },
];

export const MODULES_UI_COPY = {
  es: {
    sectionKicker: 'Explora cada módulo',
    sectionTitle: 'Todo lo que integra el dock de ',
    sectionTitleAccent: 'COS Launcher',
    sectionSubtitle:
      'Toca cualquiera de las 6 secciones para abrir su vista completa y conocer cómo funciona cada parte del sistema.',
    openAction: 'Abrir vista',
    backHome: 'Volver al inicio',
    allSectionsLabel: 'Otras secciones',
    previewLabel: 'Vista previa interactiva',
  },
  en: {
    sectionKicker: 'Explore each module',
    sectionTitle: 'Everything built into the ',
    sectionTitleAccent: 'COS Launcher dock',
    sectionSubtitle:
      'Select any of the 6 modules to open its dedicated full view and explore how each part works.',
    openAction: 'Open view',
    backHome: 'Back to home',
    allSectionsLabel: 'Other modules',
    previewLabel: 'Interactive preview',
  },
} as const;

export function getModuleById(id: string | null): CosModuleItem | null {
  if (!id) return null;
  return COS_MODULES.find((m) => m.id === id) ?? null;
}
