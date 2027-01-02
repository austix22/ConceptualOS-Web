import type { Language } from './content';

export type InfoModalTab = 'about' | 'faq';

export interface FaqEntry {
  question: string;
  answer: string;
}

export const INFO_MODAL_COPY = {
  es: {
    modalTitle: 'COS Launcher',
    closeAria: 'Cerrar ventana',
    tabs: {
      about: 'Acerca de',
      faq: 'Preguntas Frecuentes',
    },
    about: {
      title: 'Acerca de COS Launcher',
      body: 'Encender tu dispositivo y ponerte a jugar debería ser inmediato, sin interfaces saturadas ni configuraciones enredadas. COS Launcher transforma tu Android en una consola limpia donde juegos, carátulas, logros y mandos encajan de forma natural. Es un proyecto independiente, ligero y 100 % libre de anuncios.',
      pillars: [
        'Desarrollo independiente',
        '100 % sin anuncios',
        '4 consolas gratis',
      ],
    },
    faq: {
      title: 'Preguntas Frecuentes',
      items: [
        {
          question: '¿Es gratuito?',
          answer:
            'Sí. Incluye 4 consolas totalmente gratis con todas las funciones principales sin anuncios. Si necesitas añadir más plataformas de forma ilimitada, puedes desbloquear Pro.',
        },
        {
          question: '¿Incluye juegos o emuladores?',
          answer:
            'No. COS Launcher es un frontend visual para organizar tu biblioteca; necesitas contar con tus propios emuladores y copias legales de tus juegos.',
        },
        {
          question: '¿Necesito apps externas para usar mi mando?',
          answer:
            'No. El soporte de gamepad Bluetooth y USB es nativo en toda la app, incluyendo navegación por menús, probador de mandos y el panel COS HUB.',
        },
        {
          question: '¿Cómo funcionan los logros y las carátulas?',
          answer:
            'Puedes vincular tu cuenta de RetroAchievements (motor rcheevos) y usar ScreenScraper, SteamGridDB o IGDB para descargar portadas, banners e información automáticamente.',
        },
      ] as FaqEntry[],
    },
    closing: {
      titleLead: 'Conoce más sobre ',
      titleAccent: 'COS Launcher',
      subtitle:
        'Consulta los detalles del proyecto independiente y resuelve las dudas más frecuentes en un solo lugar.',
      aboutSummary: 'Proyecto independiente, ligero y 100 % libre de anuncios.',
      faqSummary: 'Compatibilidad Android, mandos, carátulas y logros.',
      discordTitle: 'Canal oficial de Discord',
      discordSummary:
        'Únete a nuestra comunidad para soporte, avances, guías y sugerencias.',
      discordAction: 'Unirse a Discord',
      kofiTitle: 'Apoya con una donación',
      kofiSummary:
        'Si te gusta COS Launcher y quieres apoyarme con una donación voluntaria, puedes invitarme un café.',
      kofiAction: 'Donar en Ko-fi',
    },
    footer: {
      tagline: 'Frontend independiente y sin anuncios.',
      exploreTitle: 'Explorar',
      exploreDock: 'Módulos del Dock',
      exploreHub: 'COS HUB Overlay',
      explorePillars: 'Base del sistema',
      infoTitle: 'Proyecto',
      playStore: 'Google Play',
      supportTitle: 'Contacto',
      copyEmail: 'Copiar correo',
      copiedEmail: 'Correo copiado',
      rights: 'COS Launcher · ConceptualOS',
    },
  },
  en: {
    modalTitle: 'COS Launcher',
    closeAria: 'Close window',
    tabs: {
      about: 'About',
      faq: 'FAQ',
    },
    about: {
      title: 'About COS Launcher',
      body: 'Powering on your device and jumping into a game should be immediate—free from cluttered menus or tedious setup. COS Launcher turns Android into a crisp console environment where your games, artwork, trophies, and controllers fit naturally together. Independently crafted, lightweight, and 100% ad-free.',
      pillars: [
        'Independent project',
        '100% ad-free',
        '4 consoles free',
      ],
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'Is COS Launcher free?',
          answer:
            'Yes. You get 4 consoles completely free with all core features and zero ads. Unlimited consoles can be unlocked with Pro whenever you need more.',
        },
        {
          question: 'Does it include games or emulators?',
          answer:
            'No. COS Launcher is a library frontend; you provide your own emulators and legally owned games.',
        },
        {
          question: 'Do I need third-party apps to use a controller?',
          answer:
            'No. Bluetooth and USB controller navigation works natively everywhere, including menus, the Gamepad Tester, and COS HUB.',
        },
        {
          question: 'How do trophies and artwork downloads work?',
          answer:
            'Link your RetroAchievements account (rcheevos engine) and connect ScreenScraper, SteamGridDB, or IGDB to fetch covers, hero banners, and metadata.',
        },
      ] as FaqEntry[],
    },
    closing: {
      titleLead: 'Learn more about ',
      titleAccent: 'COS Launcher',
      subtitle:
        'Explore the story behind the project and find quick answers to the most common questions.',
      aboutSummary: 'Independent, lightweight, and 100% ad-free project.',
      faqSummary: 'Android compatibility, controllers, artwork, and trophies.',
      discordTitle: 'Official Discord Channel',
      discordSummary:
        'Join our community for support, sneak peeks, guides, and feedback.',
      discordAction: 'Join Discord',
      kofiTitle: 'Support with a donation',
      kofiSummary:
        'If you enjoy COS Launcher and want to support development with a voluntary donation, you can buy me a coffee.',
      kofiAction: 'Donate on Ko-fi',
    },
    footer: {
      tagline: 'Independent, ad-free game frontend.',
      exploreTitle: 'Explore',
      exploreDock: 'Dock Modules',
      exploreHub: 'COS HUB Overlay',
      explorePillars: 'Core Foundation',
      infoTitle: 'Project',
      playStore: 'Google Play',
      supportTitle: 'Contact',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      rights: 'COS Launcher · ConceptualOS',
    },
  },
} as const;
