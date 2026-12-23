import type { Language } from './content';

export type InfoModalTab = 'about' | 'support' | 'faq';

export interface FaqEntry {
  question: string;
  answer: string;
}

export const INFO_MODAL_COPY = {
  es: {
    sectionKicker: 'Información & Comunidad',
    sectionTitleLead: 'Conoce más sobre ',
    sectionTitleAccent: 'COS Launcher',
    sectionSubtitle:
      'Abre la ventana de información para leer sobre el proyecto independiente, apoyar el desarrollo o resolver tus dudas frecuentes.',
    modalTitle: 'Información de COS Launcher',
    closeAria: 'Cerrar ventana',
    openWindowLabel: 'Abrir ventana',
    tabs: {
      about: 'Acerca de',
      support: 'Apoya el proyecto',
      faq: 'Preguntas Frecuentes',
    },
    cards: {
      about: {
        title: 'Acerca de COS Launcher',
        teaser: 'Filosofía de diseño limpio, desarrollo independiente y 100 % libre de anuncios.',
      },
      support: {
        title: 'Apoya el proyecto',
        teaser: 'Si COS Launcher te acompaña en tus partidas, puedes invitar un café en Ko-fi.',
      },
      faq: {
        title: 'Preguntas Frecuentes (FAQ)',
        teaser: 'Compatibilidad con Android 9.0+, controles, RetroAchievements, scraping y seguridad.',
      },
    },
    about: {
      title: 'Acerca de COS Launcher',
      body: 'Creemos que encender tu dispositivo y ponerte a jugar debería ser algo inmediato, sin interfaces saturadas, configuraciones complejas ni distracciones innecesarias. COS Launcher transforma cualquier dispositivo Android en un entorno de consola limpio y directo, donde tu colección de juegos, carátulas y logros se sienten integrados de forma natural con tus controles. Un desarrollo independiente pensado para ofrecer ligereza, privacidad y comodidad real desde la primera partida.',
      pillars: [
        'Desarrollo independiente',
        '100 % sin anuncios',
        'Compatible con controles',
      ],
      downloadAction: 'Descargar en Google Play',
    },
    support: {
      title: 'Apoya el proyecto',
      body: 'Desarrollar COS Launcher y pulir cada detalle requiere muchas horas de código, pruebas y optimización; si la app te resulta útil en tus partidas y quieres mostrar tu agradecimiento, invitarme a un café en Ko-fi es una gran forma de valorar mi tiempo y darme un empujón de energía para seguir mejorándola.',
      kofiCta: 'Invitar un café en Ko-fi',
      playCta: 'Ver en Google Play',
    },
    faq: {
      title: 'Preguntas Frecuentes (FAQ)',
      items: [
        {
          question: '¿Qué dispositivos y versiones de Android son compatibles?',
          answer:
            'COS Launcher es compatible con Android 9.0 (Pie) en adelante. Está optimizado para consolas portátiles (Ayn Odin, Retroid Pocket, Anbernic, Logitech G Cloud), smartphones, tablets y Android TV.',
        },
        {
          question: '¿Cómo funciona la navegación con controles?',
          answer:
            'El soporte es 100% nativo. Puedes conectar tu control por Bluetooth o USB-C y navegar por toda la interfaz, biblioteca y COS HUB sin requerir aplicaciones externas de mapeo.',
        },
        {
          question: '¿La aplicación incluye juegos o emuladores?',
          answer:
            'No. COS Launcher es un organizador de biblioteca e interfaz visual (frontend). Debes poseer tus propios emuladores y juegos (ROMs) legalmente adquiridos.',
        },
        {
          question: '¿Es segura la instalación desde Google Play Store?',
          answer:
            'Sí, totalmente. Construido bajo privacidad por diseño: sin anuncios invasivos ni recolección de datos, verificado por Google Play Protect.',
        },
        {
          question: '¿Cómo funciona la integración con RetroAchievements (Logros)?',
          answer:
            'Solo vincula tu cuenta de RetroAchievements. Sincronizará automáticamente tus logros obtenidos y mostrará tu avance tanto en el menú como en la overlay en partida.',
        },
        {
          question: '¿Cómo funciona la descarga de recursos e información de los juegos?',
          answer:
            'El scraping se realiza conectando con ScreenScraper y SteamGridDB mediante tus cuentas y claves API, obteniendo portadas HD, banners y videos automáticamente.',
        },
      ] as FaqEntry[],
    },
    footer: {
      tagline: 'Desarrollo independiente y 100 % sin anuncios para Android 9.0+.',
      downloadTitle: 'Aplicación',
      downloadLink: 'Google Play Store',
      infoTitle: 'Información',
      supportTitle: 'Soporte y Enlaces',
      copyEmail: 'Copiar correo',
      copiedEmail: 'Correo copiado',
      rights: 'COS Launcher · ConceptualOS',
    },
  },
  en: {
    sectionKicker: 'Information & Community',
    sectionTitleLead: 'Learn more about ',
    sectionTitleAccent: 'COS Launcher',
    sectionSubtitle:
      'Open the floating info window to read about our independent project, support ongoing development, or browse common questions.',
    modalTitle: 'COS Launcher Information',
    closeAria: 'Close window',
    openWindowLabel: 'Open window',
    tabs: {
      about: 'About',
      support: 'Support the project',
      faq: 'FAQ',
    },
    cards: {
      about: {
        title: 'About COS Launcher',
        teaser: 'Clean console philosophy, independent development, and 100% ad-free by design.',
      },
      support: {
        title: 'Support the project',
        teaser: 'If COS Launcher enhances your gaming sessions, you can buy a coffee on Ko-fi.',
      },
      faq: {
        title: 'Frequently Asked Questions',
        teaser: 'Android 9.0+ compatibility, native controllers, RetroAchievements, scraping, and privacy.',
      },
    },
    about: {
      title: 'About COS Launcher',
      body: 'We believe powering on your device and jumping into a game should be immediate—free from cluttered interfaces, complicated setup, or distractions. COS Launcher turns any Android device into a clean, focused console environment where your game collection, artwork, and achievements feel naturally integrated with your controller. Independently crafted for speed, privacy, and genuine comfort from your very first session.',
      pillars: [
        'Independent development',
        '100% ad-free',
        'Controller ready',
      ],
      downloadAction: 'Download on Google Play',
    },
    support: {
      title: 'Support the project',
      body: 'Building COS Launcher and polishing every detail takes countless hours of coding, testing, and optimization. If the app makes your gaming sessions better and you would like to show your appreciation, buying me a coffee on Ko-fi is a meaningful way to support my time and fuel future improvements.',
      kofiCta: 'Buy a coffee on Ko-fi',
      playCta: 'View on Google Play',
    },
    faq: {
      title: 'Frequently Asked Questions (FAQ)',
      items: [
        {
          question: 'Which devices and Android versions are supported?',
          answer:
            'COS Launcher supports Android 9.0 (Pie) and newer. It is optimized for handheld consoles (Ayn Odin, Retroid Pocket, Anbernic, Logitech G Cloud), smartphones, tablets, and Android TV.',
        },
        {
          question: 'How does controller navigation work?',
          answer:
            'Support is 100% native. Connect your controller via Bluetooth or USB-C and navigate the entire interface, library, and COS HUB without needing external button-mapping apps.',
        },
        {
          question: 'Does the app include games or emulators?',
          answer:
            'No. COS Launcher is a library organizer and visual frontend. You must provide your own emulators and legally owned games (ROMs).',
        },
        {
          question: 'Is installing from Google Play Store safe?',
          answer:
            'Yes, completely. Built with privacy by design: no intrusive ads or personal data harvesting, verified by Google Play Protect.',
        },
        {
          question: 'How does RetroAchievements integration work?',
          answer:
            'Simply link your RetroAchievements account. It automatically syncs your unlocked trophies and displays your progress both in the launcher menu and inside the in-game overlay.',
        },
        {
          question: 'How does game artwork and metadata downloading work?',
          answer:
            'Scraping connects to ScreenScraper and SteamGridDB using your own accounts and API keys, automatically fetching HD box art, banners, and videos.',
        },
      ] as FaqEntry[],
    },
    footer: {
      tagline: 'Independent and 100% ad-free game launcher for Android 9.0+.',
      downloadTitle: 'Application',
      downloadLink: 'Google Play Store',
      infoTitle: 'Information',
      supportTitle: 'Support & Links',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      rights: 'COS Launcher · ConceptualOS',
    },
  },
} as const;
