/* ==========================================================================
   COS LAUNCHER — Interactive Nintendo Console OS Engine (v4.0)
   ========================================================================== */

(() => {
    'use strict';

    const root = document.documentElement;

    /* ----------------------------------------------------------------------
       1. Native Tactile SFX Engine (using repository audio assets)
       ---------------------------------------------------------------------- */
    let sfxEnabled = true;
    const sfxPool = {
        click1: document.getElementById('sfxClick1'),
        click2: document.getElementById('sfxClick2'),
        open: document.getElementById('sfxJuegoAbrir')
    };

    const playSfx = (key, vol = 0.65) => {
        if (!sfxEnabled) return;
        const base = sfxPool[key];
        if (!base) return;
        try {
            const clone = base.cloneNode(true);
            clone.volume = vol;
            const p = clone.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
        } catch (_) {}
    };

    /* ----------------------------------------------------------------------
       2. System Toast Helper
       ---------------------------------------------------------------------- */
    const toastEl = document.getElementById('osToast');
    const toastText = document.getElementById('osToastText');
    let toastTimer = null;

    const showToast = (msg) => {
        if (!toastEl || !toastText) return;
        toastText.textContent = msg;
        toastEl.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('visible');
        }, 2200);
    };

    /* ----------------------------------------------------------------------
       3. Live System Clock
       ---------------------------------------------------------------------- */
    const clockEl = document.getElementById('osClockText');
    const updateClock = () => {
        if (!clockEl) return;
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        clockEl.textContent = `${hh}:${mm}`;
    };
    updateClock();
    setInterval(updateClock, 20000);

    /* ----------------------------------------------------------------------
       4. Full ES / EN Translations Dictionary (All existing content preserved)
       ---------------------------------------------------------------------- */
    const i18n = {
        es: {
            hero_badge_short: 'v1.1.0 Platinum',
            ctrl_opaque: 'Opaco',
            hero_badge: 'Versión 1.1.0 Platinum disponible',
            hero_title: 'Tus juegos, <br><span class="accent-gradient-text">en un solo lugar</span>',
            hero_desc: 'COS Launcher reúne tus juegos de Android y emuladores en una biblioteca organizada. Disfruta de navegación con controles, logros de RetroAchievements y accesos rápidos durante tus partidas con COS HUB.',
            cta_download: 'Obtener COS Launcher',
            cta_explore: 'Explorar funciones',
            nav_wallpaper: 'Live Wallpaper',
            m1_title: '100% Controles',
            m1_sub: 'Cruceta, sticks y atajos',
            m2_title: 'RetroAchievements',
            m2_sub: 'Motor oficial rcheevos',
            m3_title: 'Sin anuncios',
            m3_sub: 'Gratis desde el día 1',
            sim_label: 'Demo Interactiva • COS OS',
            sim_options_short: 'Opciones',
            sim_btn_launch: 'Iniciar',
            sim_btn_3ds: 'Opciones 3DS',
            sim_btn_fav: 'Favorito',
            sim_tip: 'Prueba los estilos arriba ↑',
            sim_launching: 'Iniciando software...',
            nav_features: 'Funciones',
            features_title: 'Diseñado para <span class="accent-gradient-text">dispositivos portátiles</span>',
            features_desc: 'Organiza tu colección de juegos con recursos gráficos, logros y accesos rápidos en pantalla.',
            f1_title: 'Navegación con controles',
            f1_desc: 'Recorre la interfaz con tus controles y disfruta de una navegación fluida e intuitiva.',
            f2_title: 'Recursos y copias de seguridad',
            f2_desc: 'Descarga recursos gráficos de forma automática o manual, e importa o exporta copias de seguridad.',
            f3_title: 'COS HUB',
            f3_desc: 'Abre una superposición flotante con herramientas y accesos rápidos mientras juegas.',
            f4_title: 'Sistema de Logros Integrado',
            f4_desc: 'Conecta con RetroAchievements para desbloquear logros y seguir tu progreso.',
            f5_title: 'Seguimiento de Tiempo de Juego',
            f5_desc: 'Consulta cuánto tiempo has dedicado a cada juego.',
            f7_title: 'Central de descargas',
            f7_desc: 'Enlaces de descarga directos y oficiales de los emuladores.',
            f8_title: 'Parcheador de ROMs',
            f8_desc: 'Parchea tus juegos en vivo de forma nativa sin necesidad de aplicaciones externas.',
            f9_title: 'Videos de inicio',
            f9_desc: 'Asigna clips de vídeo de inicio personalizados a cada consola para una entrada más cinematográfica a los juegos.',
            btn_prev: 'Anterior',
            btn_next: 'Siguiente',
            hub_subtitle: 'ACCESOS RÁPIDOS DURANTE LA PARTIDA',
            hub_title: '<span class="accent-gradient-text">COS HUB</span> Overlay',
            hub_desc: 'COS HUB abre un panel flotante sobre el juego para consultar logros, cambiar ajustes del sistema, revisar el estado del dispositivo y acceder a herramientas rápidas sin salir de la partida.',
            hub_check1: 'Acceso rápido en pantalla durante tus partidas.',
            hub_check2: 'Controla volumen, brillo y No molestar.',
            hub_check3: 'Consulta controles, batería y estado del dispositivo.',
            hub_check4: 'Toma notas o consulta guías con el navegador integrado.',
            hub_p_playing: 'JUGANDO A',
            hub_p_session: 'Sesión activa • 01:14:22 • 60 FPS',
            hub_p_ach: 'LOGROS EN PARTIDA',
            hub_p_sys: 'HERRAMIENTAS DE SISTEMA',
            hub_vol: 'Volumen',
            hub_bright: 'Brillo',
            hub_dnd: 'No molestar',
            hub_on: 'Activado',
            hub_off: 'Desactivado',
            hub_notes: 'Notas',
            hub_p_music: 'REPRODUCTOR DE MÚSICA',
            hub_p_web: 'NAVEGADOR WEB INTEGRADO',
            hub_web_title: 'Estrategia para vencer jefes',
            hub_web_desc: 'Consulta mapas, combos y guías paso a paso directamente encima de tu partida sin minimizar el emulador.',
            hub_p_pad: 'CONTROLES',
            hub_pad_name: 'Control Bluetooth / USB-C',
            hub_pad_bat: 'Batería del control: 85%',
            hub_p_hw: 'ESTADO DEL DISPOSITIVO',
            hw_bat: 'Temp. Batería',
            hw_cpu: 'Temp. CPU',
            hw_sto: 'Almacenamiento',
            hw_ram: 'Memoria RAM',
            ach_subtitle: 'SISTEMA DE LOGROS',
            ach_title: 'Integración con <span class="accent-gradient-text">RetroAchievements</span>',
            ach_desc: 'Revive tus juegos favoritos con la emoción de los logros modernos. COS Launcher se conecta de forma directa con tu cuenta de RetroAchievements utilizando el motor oficial <strong>rcheevos</strong>, permitiéndote competir, sumar puntos y llevar un registro de tus hazañas.',
            ach_check1: 'Sincronización de perfil y lista de logros.',
            ach_check2: 'Integración nativa con el motor rcheevos.',
            ach_check3: 'Seguimiento de porcentaje completado.',
            ach_check4: 'Consulta tus logros desbloqueados tanto en el menú como en COS HUB.',
            ach_t1: 'Primer campeón',
            ach_d1: 'Gana tu primera batalla',
            ra_hint: 'Toca cualquier trofeo para inspeccionarlo:',
            dl_subtitle: 'DESCARGAS OFICIALES',
            dl_title: 'Obtén <span class="accent-gradient-text">COS Launcher y Complementos</span>',
            dl_desc: 'Descarga COS Launcher desde Google Play y añade secciones adicionales con el complemento oficial de tienda.',
            dl_store_badge: 'TIENDA OFICIAL',
            dl_cos_title: 'COS Launcher',
            dl_store_desc: 'Instala y actualiza la app desde Google Play.',
            dl_spec_version: '<strong>Versión:</strong> v1.1.0 Platinum',
            dl_spec_req: '<strong>Requisitos:</strong> Android 9.0+',
            dl_spec_updates: '<strong>Actualizaciones:</strong> Automáticas',
            dl_spec_protect: '<strong>Seguridad:</strong> Play Protect',
            dl_store_btn: 'Abrir tienda',
            dl_complements_badge: 'COMPLEMENTOS',
            dl_complements_title: 'COS Store Complements',
            dl_complements_desc: 'Añade más secciones a la tienda.',
            dl_complements_type: '<strong>Tipo:</strong> Plugin oficial COS',
            dl_complements_extra: '<strong>Extra:</strong> Sonidos, Emuladores, Ports',
            dl_complements_setup: '<strong>Ajuste:</strong> Automático al instalar',
            dl_complements_btn: 'Descargar',
            pricing_free_badge: 'GRATIS',
            pricing_free_title: 'Edición Estándar',
            pricing_desc: 'COS Launcher es 100% funcional y libre de anuncios desde el primer segundo.',
            pricing_f1: '<strong>Juegos ilimitados</strong> en tu biblioteca',
            pricing_f2: 'Hasta <strong>2 consolas</strong> configuradas',
            pricing_f3: 'Navegación nativa con <strong>mandos</strong>',
            pricing_f4: 'Scraping de <strong>metadatos y recursos</strong>',
            pricing_f5: 'Menú <strong>Overlay</strong> en partida',
            pricing_f6: '<strong>100% libre de anuncios</strong>',
            pricing_f7: 'Cambio de nombres estándar',
            pricing_console_capsule: '<i class="fa-solid fa-plus"></i><span>Por $1.50 USD puedes agregar más de 2 consolas.</span>',
            wp_home_teaser_title: 'Lleva este fondo interactivo a tu teléfono con Conceptual Live Wallpaper',
            wp_home_teaser_desc: 'Mismo motor de partículas, 6 estilos únicos, optimizado para cualquier pantalla y cero consumo de batería en reposo.',
            wp_home_teaser_btn: 'Ver Conceptual Live Wallpaper',
            faq_subtitle: 'RESOLVEMOS TUS DUDAS',
            faq_title: 'Preguntas <span class="accent-gradient-text">Frecuentes</span>',
            faq_q1: '¿Qué dispositivos y versiones de Android son compatibles?',
            faq_a1: 'COS Launcher es compatible con Android 9.0 (Pie) en adelante. Está optimizado para funcionar con máxima fluidez tanto en consolas portátiles dedicadas (Ayn Odin, Retroid Pocket, Anbernic, Logitech G Cloud) como en smartphones, tablets y dispositivos Android TV.',
            faq_q2: '¿Cómo funciona la navegación con controles?',
            faq_a2: 'El soporte es 100% nativo. Puedes conectar tu control por Bluetooth o USB-C y navegar por toda la interfaz, biblioteca y herramientas de COS HUB utilizando la cruceta, sticks y botones sin requerir aplicaciones externas de mapeo.',
            faq_q3: '¿La aplicación incluye juegos o emuladores?',
            faq_a3: 'No. COS Launcher es un organizador de biblioteca e interfaz visual de alto rendimiento (frontend). Debes poseer tus propios emuladores y juegos (ROMs) legalmente adquiridos; la aplicación se encarga de organizarlos, descargar sus carátulas y brindarte lanzamientos directos e instantáneos.',
            faq_q4: '¿Es segura la instalación desde Google Play Store?',
            faq_a4: 'Sí, totalmente. COS Launcher está construido bajo el principio de privacidad por diseño: es una aplicación sin anuncios invasivos ni recolección de datos personales, verificada y protegida directamente por Google Play Protect.',
            faq_q5: '¿Cómo funciona la integración con RetroAchievements (Logros)?',
            faq_a5: 'Solo debes vincular tu cuenta de RetroAchievements desde la app. COS Launcher sincronizará automáticamente tus logros obtenidos, mostrará tu progreso en tiempo real dentro de tu perfil y desplegará un menú superpuesto (Overlay) durante tus partidas para consultar y seguir tus logros al instante.',
            faq_q6: '¿Cómo funciona la descarga de recursos e información de los juegos?',
            faq_a6: 'El scraping de recursos se realiza mediante conexión con ScreenScraper y SteamGridDB utilizando tus cuentas y claves API. Al configurarlas en la app, COS Launcher obtiene e integra iconos en alta definición, fondos de pantalla (banners), vistas previas en video e información de cada juego.',
            faq_q7: '¿COS Launcher es gratis o tiene compras dentro de la app?',
            faq_a7: 'COS Launcher se descarga y se disfruta 100% gratis con juegos ilimitados, scraping, funciones del overlay y hasta 2 consolas sin publicidad. Por un único pago de $1.50 USD dentro de la app puedes agregar más de 2 consolas.',
            about_title: 'Acerca de <span class="accent-gradient-text">COS Launcher</span>',
            about_desc: 'Creemos que encender tu dispositivo y ponerte a jugar debería ser algo inmediato, sin interfaces saturadas, configuraciones complejas ni distracciones innecesarias. COS Launcher transforma cualquier dispositivo Android en un entorno de consola limpio y directo, donde tu colección de juegos y logros se sienten integrados de forma natural con tus controles.',
            about_pill1: 'Desarrollo independiente',
            about_pill2: '100% sin anuncios',
            about_pill3: 'Compatible con controles',
            kofi_title: 'Apoya el <span class="accent-gradient-text">proyecto</span>',
            kofi_desc: 'Desarrollar COS Launcher y pulir cada detalle requiere muchas horas de código, pruebas y optimización; si la app te resulta útil en tus partidas, invitarme a un café en Ko-fi ayuda a seguir mejorándola.',
            kofi_pill1: 'Hecho para la comunidad',
            kofi_pill2: 'Impulsa nuevas mejoras',
            kofi_pill3: 'Donación libre',
            kofi_btn: 'Apoyar en Ko-fi',
            footer_rights: '&copy; 2026 COS Launcher. Todos los derechos reservados.',
            footer_contact_text: 'Contacto y Soporte:',
            footer_dev_text: 'Desarrollado por',
            dock_home: 'Inicio',
            nav_cos_hub: 'COS HUB',
            nav_achievements: 'Logros',
            nav_download: 'Descargas',
            dock_info: 'Info & FAQ',
            hint_tabs: 'Pestañas',
            hint_move: 'Mover',
            hint_shell: 'Switch / 3DS',
            hint_theme: 'Tema',
            ds3_t0: 'General',
            ds3_t1: 'Arte',
            ds3_t2: 'Emulación',
            ds3_t3: 'Gestión',
            ds3_close: 'Cerrar'
        },
        en: {
            hero_badge_short: 'v1.1.0 Platinum',
            ctrl_opaque: 'Opaque',
            hero_badge: 'Version 1.1.0 Platinum available',
            hero_title: 'Your games, <br><span class="accent-gradient-text">all in one place</span>',
            hero_desc: 'COS Launcher brings your Android games and emulators together in one organized library. Enjoy controller-friendly navigation, RetroAchievements, and quick in-game access with COS HUB.',
            cta_download: 'Get COS Launcher',
            cta_explore: 'Explore features',
            nav_wallpaper: 'Live Wallpaper',
            m1_title: '100% Controller',
            m1_sub: 'D-pad, sticks & shortcuts',
            m2_title: 'RetroAchievements',
            m2_sub: 'Official rcheevos engine',
            m3_title: 'Zero ads',
            m3_sub: 'Free from day one',
            sim_label: 'Interactive Demo • COS OS',
            sim_options_short: 'Options',
            sim_btn_launch: 'Launch',
            sim_btn_3ds: '3DS Options',
            sim_btn_fav: 'Favorite',
            sim_tip: 'Try live themes above ↑',
            sim_launching: 'Starting software...',
            nav_features: 'Features',
            features_title: 'Designed for <span class="accent-gradient-text">handheld devices</span>',
            features_desc: 'Organize your game collection with artwork, achievements, and on-screen shortcuts.',
            f1_title: 'Controller-friendly navigation',
            f1_desc: 'Navigate the interface with your controller and enjoy a smooth, intuitive experience.',
            f2_title: 'Artwork & backups',
            f2_desc: 'Download game artwork automatically or manually, and import or export backups.',
            f3_title: 'COS HUB',
            f3_desc: 'Open a floating overlay with useful tools and shortcuts while you play.',
            f4_title: 'Integrated Achievement System',
            f4_desc: 'Connect to RetroAchievements to unlock achievements and track your progress.',
            f5_title: 'Playtime Tracking',
            f5_desc: 'See how much time you have spent playing each game.',
            f7_title: 'Download Hub',
            f7_desc: 'Direct and official download links for emulators.',
            f8_title: 'ROM Patcher',
            f8_desc: 'Patch your games live natively without needing external apps.',
            f9_title: 'Startup Videos',
            f9_desc: 'Assign custom startup video clips to each console for a more cinematic entrance into your games.',
            btn_prev: 'Previous',
            btn_next: 'Next',
            hub_subtitle: 'QUICK ACCESS WHILE YOU PLAY',
            hub_title: '<span class="accent-gradient-text">COS HUB</span> Overlay',
            hub_desc: 'COS HUB opens a floating panel over your game for achievements, system controls, device status, and quick tools without leaving your current session.',
            hub_check1: 'Quick on-screen access while you play.',
            hub_check2: 'Adjust volume, brightness, and Do Not Disturb.',
            hub_check3: 'Check controller, battery, and device status.',
            hub_check4: 'Take notes or look up guides with the built-in browser.',
            hub_p_playing: 'NOW PLAYING',
            hub_p_session: 'Active session • 01:14:22 • 60 FPS',
            hub_p_ach: 'IN-GAME ACHIEVEMENTS',
            hub_p_sys: 'SYSTEM TOOLS',
            hub_vol: 'Volume',
            hub_bright: 'Brightness',
            hub_dnd: 'Do Not Disturb',
            hub_on: 'Enabled',
            hub_off: 'Disabled',
            hub_notes: 'Notes',
            hub_p_music: 'MUSIC PLAYER',
            hub_p_web: 'BUILT-IN WEB BROWSER',
            hub_web_title: 'Boss Strategy Walkthrough',
            hub_web_desc: 'Browse maps, combos, and step-by-step guides right above your game without leaving the emulator.',
            hub_p_pad: 'CONTROLLERS',
            hub_pad_name: 'Bluetooth / USB-C Controller',
            hub_pad_bat: 'Controller battery: 85%',
            hub_p_hw: 'DEVICE STATUS',
            hw_bat: 'Battery Temp',
            hw_cpu: 'CPU Temp',
            hw_sto: 'Storage',
            hw_ram: 'RAM Memory',
            ach_subtitle: 'ACHIEVEMENT SYSTEM',
            ach_title: '<span class="accent-gradient-text">RetroAchievements</span> Integration',
            ach_desc: 'Relive your favorite games with the thrill of modern achievements. COS Launcher connects directly to your RetroAchievements account using the official <strong>rcheevos</strong> engine, allowing you to compete, earn points, and track your gaming feats.',
            ach_check1: 'Profile sync and achievement list.',
            ach_check2: 'Native integration with the rcheevos engine.',
            ach_check3: 'Track completion percentage and earned points.',
            ach_check4: 'Check unlocked achievements both in the launcher and COS HUB.',
            ach_t1: 'First Champion',
            ach_d1: 'Win your first battle',
            ra_hint: 'Tap any trophy to inspect it:',
            dl_subtitle: 'OFFICIAL DOWNLOADS',
            dl_title: 'Get <span class="accent-gradient-text">COS Launcher & Add-ons</span>',
            dl_desc: 'Download COS Launcher on Google Play and expand store sections with the official complements add-on.',
            dl_store_badge: 'OFFICIAL STORE',
            dl_cos_title: 'COS Launcher',
            dl_store_desc: 'Install and update the app from Google Play.',
            dl_spec_version: '<strong>Version:</strong> v1.1.0 Platinum',
            dl_spec_req: '<strong>Requirements:</strong> Android 9.0+',
            dl_spec_updates: '<strong>Updates:</strong> Automatic',
            dl_spec_protect: '<strong>Security:</strong> Play Protect',
            dl_store_btn: 'Open store',
            dl_complements_badge: 'COMPLEMENTS',
            dl_complements_title: 'COS Store Complements',
            dl_complements_desc: 'Add more sections to the store.',
            dl_complements_type: '<strong>Type:</strong> Official COS plugin',
            dl_complements_extra: '<strong>Extra:</strong> Sounds, Emulators, Ports',
            dl_complements_setup: '<strong>Setup:</strong> Automatic on install',
            dl_complements_btn: 'Download',
            pricing_free_badge: 'FREE',
            pricing_free_title: 'Standard Edition',
            pricing_desc: 'COS Launcher is 100% functional and ad-free from day one.',
            pricing_f1: '<strong>Unlimited games</strong> in your library',
            pricing_f2: 'Up to <strong>2 configured consoles</strong>',
            pricing_f3: 'Native navigation with <strong>controllers</strong>',
            pricing_f4: 'Scraping of <strong>metadata & resources</strong>',
            pricing_f5: 'In-game <strong>Overlay</strong> menu',
            pricing_f6: '<strong>100% ad-free</strong>',
            pricing_f7: 'Standard name editing',
            pricing_console_capsule: '<i class="fa-solid fa-plus"></i><span>For $1.50 USD, you can add more than 2 consoles.</span>',
            wp_home_teaser_title: 'Bring this interactive background to your phone with Conceptual Live Wallpaper',
            wp_home_teaser_desc: 'Same particle engine, 6 unique styles, optimized for every screen and zero idle battery drain.',
            wp_home_teaser_btn: 'View Conceptual Live Wallpaper',
            faq_subtitle: 'EVERYTHING YOU NEED TO KNOW',
            faq_title: 'Frequently Asked <span class="accent-gradient-text">Questions</span>',
            faq_q1: 'Which devices and Android versions are supported?',
            faq_a1: 'COS Launcher supports Android 9.0 (Pie) and above. It is optimized to run smoothly on dedicated gaming handhelds (Ayn Odin, Retroid Pocket, Anbernic, Logitech G Cloud) as well as smartphones, tablets, and Android TV devices.',
            faq_q2: 'How does controller navigation work?',
            faq_a2: 'Controller support is 100% native. Connect your controller via Bluetooth or USB-C and navigate the entire interface, library, and COS HUB tools using the D-pad, analog sticks, and buttons without external mapping apps.',
            faq_q3: 'Does the application include games or emulators?',
            faq_a3: 'No. COS Launcher is a high-performance frontend visual interface and library organizer. You must provide your own legally acquired emulators and games (ROMs); the app organizes them, fetches artwork, and launches them directly.',
            faq_q4: 'Is installing from Google Play Store safe?',
            faq_a4: 'Yes, completely safe. COS Launcher is built with privacy-by-design principles: zero invasive ads, no personal data collection, verified and protected directly by Google Play Protect.',
            faq_q5: 'How does RetroAchievements integration work?',
            faq_a5: 'Simply link your RetroAchievements account from the app. COS Launcher syncs your earned achievements, tracks real-time progress on your profile, and lets you inspect them in-game via COS HUB.',
            faq_q6: 'How does game assets and details scraping work?',
            faq_a6: 'Asset and metadata scraping connects to ScreenScraper and SteamGridDB using your accounts and API keys to download HD icons, banners, video previews, and game info.',
            faq_q7: 'Is COS Launcher free or does it include in-app purchases?',
            faq_a7: 'COS Launcher is 100% free with unlimited games, art scraping, overlay features, and up to 2 consoles with zero ads. For a one-time $1.50 USD payment, you can add more than 2 consoles.',
            about_title: 'About <span class="accent-gradient-text">COS Launcher</span>',
            about_desc: 'We believe turning on your device and jumping into a game should be effortless—free from cluttered menus and complex setups. COS Launcher transforms any Android device into a clean, dedicated console environment where your library and achievements feel native with your controllers.',
            about_pill1: 'Indie development',
            about_pill2: '100% ad-free',
            about_pill3: 'Controller-friendly',
            kofi_title: 'Support the <span class="accent-gradient-text">Project</span>',
            kofi_desc: 'Developing COS Launcher and polishing every detail takes countless hours of coding and testing; if the app improves your gaming sessions, buying a coffee on Ko-fi helps fuel new updates.',
            kofi_pill1: 'Built for the community',
            kofi_pill2: 'Powers new updates',
            kofi_pill3: 'Free-will donation',
            kofi_btn: 'Support on Ko-fi',
            footer_rights: '&copy; 2026 COS Launcher. All rights reserved.',
            footer_contact_text: 'Contact & Support:',
            footer_dev_text: 'Developed by',
            dock_home: 'Home',
            nav_cos_hub: 'COS HUB',
            nav_achievements: 'Achievements',
            nav_download: 'Downloads',
            dock_info: 'Info & FAQ',
            hint_tabs: 'Tabs',
            hint_move: 'Move',
            hint_shell: 'Switch / 3DS',
            hint_theme: 'Theme',
            ds3_t0: 'General',
            ds3_t1: 'Artwork',
            ds3_t2: 'Emulation',
            ds3_t3: 'Manage',
            ds3_close: 'Close'
        }
    };

    let currentLang = 'es';
    const langTextEl = document.getElementById('langText');

    const applyLanguage = (lang) => {
        currentLang = lang;
        root.setAttribute('lang', lang);
        const dict = i18n[lang];
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });
        if (langTextEl) langTextEl.textContent = lang === 'es' ? 'EN' : 'ES';
        renderFeatureInspector(selectedFeatureIdx);
        renderRaSelection(selectedRaIdx);
        renderDs3Tab(activeDs3Tab);
    };

    document.getElementById('langToggleBtn')?.addEventListener('click', () => {
        playSfx('click1');
        applyLanguage(currentLang === 'es' ? 'en' : 'es');
        showToast(currentLang === 'es' ? 'Idioma: Español' : 'Language: English');
    });

    /* ----------------------------------------------------------------------
       5. Live OS Appearance Engine (Shell, Surface, Theme, Accent + Dock SVG)
       ---------------------------------------------------------------------- */
    const updateDockSvgStrokes = () => {
        document.querySelectorAll('#osUnifiedDock .dock-applet-btn').forEach((btn) => {
            const isActive = btn.classList.contains('active');
            const outer = btn.querySelector('.dock-outer-stroke');
            const innerAccent = btn.querySelectorAll('.dock-inner-accent');
            const innerFill = btn.querySelectorAll('.dock-inner-fill');
            if (!outer) return;
            const restColor = outer.getAttribute('data-rest-color') || '#00A8D6';
            if (isActive) {
                outer.setAttribute('stroke', 'url(#cosAccentRingGrad)');
                innerAccent.forEach((p) => p.setAttribute('stroke', 'var(--accent)'));
                innerFill.forEach((p) => p.setAttribute('fill', 'var(--accent)'));
            } else {
                outer.setAttribute('stroke', restColor);
                innerAccent.forEach((p) => p.setAttribute('stroke', restColor));
                innerFill.forEach((p) => p.setAttribute('fill', restColor));
            }
        });
    };

    // Hover preview on dock icon outer stroke -> morphs to accent gradient on hover too!
    document.querySelectorAll('#osUnifiedDock .dock-applet-btn').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
            const outer = btn.querySelector('.dock-outer-stroke');
            if (outer) outer.setAttribute('stroke', 'url(#cosAccentRingGrad)');
        });
        btn.addEventListener('mouseleave', () => {
            updateDockSvgStrokes();
        });
    });

    // Shell Style (Switch Horizon vs Cocoon 3DS)
    document.querySelectorAll('[data-shell-set]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-shell-set');
            root.setAttribute('data-shell', val);
            document.querySelectorAll('[data-shell-set]').forEach((b) => b.classList.toggle('active', b === btn));
            playSfx('click1');
            showToast(val === 'cocoon'
                ? (currentLang === 'es' ? 'Diseño: Cocoon 3DS' : 'Style: Cocoon 3DS')
                : (currentLang === 'es' ? 'Diseño: Nintendo Switch' : 'Style: Nintendo Switch'));
        });
    });

    // Surface Material (Opaque vs Glass)
    document.querySelectorAll('[data-surface-set]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-surface-set');
            root.setAttribute('data-surface', val);
            document.querySelectorAll('[data-surface-set]').forEach((b) => b.classList.toggle('active', b === btn));
            playSfx('click1');
            showToast(val === 'glass'
                ? (currentLang === 'es' ? 'Superficie: Efecto Glass' : 'Surface: Glass Material')
                : (currentLang === 'es' ? 'Superficie: Sólido Opaco' : 'Surface: Solid Opaque'));
        });
    });

    // Accent Color Picker
    document.querySelectorAll('[data-accent-set]').forEach((swatch) => {
        swatch.addEventListener('click', () => {
            const accent = swatch.getAttribute('data-accent-set');
            root.setAttribute('data-accent', accent);
            document.querySelectorAll('[data-accent-set]').forEach((s) => s.classList.toggle('active', s === swatch));
            updateDockSvgStrokes();
            playSfx('click1');
        });
    });

    // Light / Dark Theme Toggle
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeToggleIcon = document.getElementById('themeToggleIcon');
    const toggleTheme = () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        if (themeToggleIcon) {
            themeToggleIcon.className = next === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        }
        playSfx('click1');
        showToast(next === 'dark'
            ? (currentLang === 'es' ? 'Tema: Negro Consola' : 'Theme: Basic Black')
            : (currentLang === 'es' ? 'Tema: Blanco Horizon' : 'Theme: Basic White'));
    };
    themeToggleBtn?.addEventListener('click', toggleTheme);

    // SFX Toggle
    const sfxToggleBtn = document.getElementById('sfxToggleBtn');
    const sfxToggleIcon = document.getElementById('sfxToggleIcon');
    sfxToggleBtn?.addEventListener('click', () => {
        sfxEnabled = !sfxEnabled;
        sfxToggleBtn.classList.toggle('active-state', sfxEnabled);
        if (sfxToggleIcon) {
            sfxToggleIcon.className = sfxEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
        }
        if (sfxEnabled) playSfx('click1');
        showToast(sfxEnabled
            ? (currentLang === 'es' ? 'Sonidos táctiles activados' : 'Tactile UI sounds ON')
            : (currentLang === 'es' ? 'Sonidos táctiles silenciados' : 'Tactile UI sounds OFF'));
    });

    /* ----------------------------------------------------------------------
       6. Console View Switcher (6 Views + Hash Support + Keyboard L/R)
       ---------------------------------------------------------------------- */
    const views = Array.from(document.querySelectorAll('.os-view'));
    const dockBtns = Array.from(document.querySelectorAll('#osUnifiedDock [data-view-target]'));
    let activeViewIdx = 0;

    const switchView = (targetIdx, playSound = true) => {
        const idx = ((targetIdx % views.length) + views.length) % views.length;
        if (idx === activeViewIdx && views[idx].classList.contains('active')) return;
        const dirClass = idx >= activeViewIdx ? 'enter-right' : 'enter-left';

        views.forEach((v, i) => {
            v.classList.remove('active', 'enter-right', 'enter-left');
            if (i === idx) {
                v.classList.add('active', dirClass);
            }
        });

        dockBtns.forEach((b) => {
            const bIdx = Number(b.getAttribute('data-view-target'));
            const isNow = bIdx === idx;
            b.classList.toggle('active', isNow);
            b.setAttribute('aria-selected', String(isNow));
        });

        activeViewIdx = idx;
        updateDockSvgStrokes();
        if (playSound) playSfx('click1');
        if (idx === 4) resizeWpCanvas();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    dockBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            switchView(Number(btn.getAttribute('data-view-target')));
        });
    });

    document.querySelectorAll('[data-jump-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
            switchView(Number(btn.getAttribute('data-jump-view')));
        });
    });

    document.getElementById('brandHomeBtn')?.addEventListener('click', () => switchView(0));

    // Preserve old anchor URLs (#features, #neural-overlay, #achievements, #download, #faq, #about, #kofi)
    const hashToView = {
        '#features': 1,
        '#neural-overlay': 2,
        '#achievements': 3,
        '#download': 4,
        '#faq': 5,
        '#about': 5,
        '#kofi': 5
    };
    if (window.location.hash && hashToView[window.location.hash] !== undefined) {
        switchView(hashToView[window.location.hash], false);
    }

    /* ----------------------------------------------------------------------
       7. Home Interactive COS OS Simulator + Nintendo 3DS Options Modal
       ---------------------------------------------------------------------- */
    const simTiles = Array.from(document.querySelectorAll('.sim-game-tile'));
    const simStage = document.getElementById('simGamesStage');
    const simActiveTitle = document.getElementById('simActiveTitle');
    const simActiveTime = document.getElementById('simActiveTime');
    const simSplash = document.getElementById('simLaunchSplash');
    const simSplashIcon = document.getElementById('simSplashIcon');
    const simSplashTitle = document.getElementById('simSplashTitle');
    let focusedGameIdx = 0;

    const focusSimGame = (idx, silent = false) => {
        focusedGameIdx = ((idx % simTiles.length) + simTiles.length) % simTiles.length;
        const tile = simTiles[focusedGameIdx];
        simTiles.forEach((t, i) => t.classList.toggle('focused', i === focusedGameIdx));
        if (simStage && !simStage.classList.contains('grid-2x')) {
            tile.scrollIntoView({ behavior: silent ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
        }
        if (simActiveTitle) simActiveTitle.textContent = tile.dataset.title;
        if (simActiveTime) simActiveTime.textContent = tile.dataset.time;
        if (!silent) playSfx('click1', 0.55);
    };

    const launchSimGame = () => {
        const tile = simTiles[focusedGameIdx];
        if (!tile || !simSplash) return;
        playSfx('open', 0.72);
        if (simSplashIcon) {
            simSplashIcon.style.background = tile.dataset.color;
            simSplashIcon.innerHTML = `<i class="fa-solid ${tile.dataset.icon}"></i>`;
        }
        if (simSplashTitle) simSplashTitle.textContent = tile.dataset.title;
        simSplash.classList.add('active');
        setTimeout(() => {
            simSplash.classList.remove('active');
        }, 1450);
    };

    const toggleFavSimGame = () => {
        const tile = simTiles[focusedGameIdx];
        if (!tile) return;
        const isFav = tile.classList.toggle('is-fav');
        playSfx('click1');
        showToast(isFav
            ? `${tile.dataset.title} ★`
            : (currentLang === 'es' ? `Quitado de favoritos` : `Removed from favorites`));
    };

    simTiles.forEach((tile, idx) => {
        tile.addEventListener('click', () => {
            if (focusedGameIdx === idx) {
                launchSimGame();
            } else {
                focusSimGame(idx);
            }
        });
    });

    document.getElementById('simRowBtn')?.addEventListener('click', (e) => {
        simStage?.classList.remove('grid-2x');
        e.currentTarget.classList.add('active');
        document.getElementById('simGridBtn')?.classList.remove('active');
        playSfx('click1');
    });

    document.getElementById('simGridBtn')?.addEventListener('click', (e) => {
        simStage?.classList.add('grid-2x');
        e.currentTarget.classList.add('active');
        document.getElementById('simRowBtn')?.classList.remove('active');
        playSfx('click1');
    });

    document.getElementById('simLaunchBtn')?.addEventListener('click', launchSimGame);
    document.getElementById('simFavBtn')?.addEventListener('click', toggleFavSimGame);

    // Nintendo 3DS Style Game Options Modal
    const ds3Backdrop = document.getElementById('ds3ModalBackdrop');
    const ds3Body = document.getElementById('ds3ModalBody');
    const ds3Tabs = Array.from(document.querySelectorAll('[data-ds3-tab]'));
    let activeDs3Tab = 0;

    const ds3TabActions = {
        es: [
            [
                { icon: 'fa-pen', label: 'Renombrar título' },
                { icon: 'fa-star', label: 'Alternar favorito' },
                { icon: 'fa-clock', label: 'Registro de actividad' },
                { icon: 'fa-trophy', label: 'Ver logros RA' }
            ],
            [
                { icon: 'fa-wand-magic-sparkles', label: 'Scraping automático' },
                { icon: 'fa-image', label: 'Cambiar carátula' },
                { icon: 'fa-panorama', label: 'Cambiar banner' },
                { icon: 'fa-clapperboard', label: 'Video de inicio' }
            ],
            [
                { icon: 'fa-microchip', label: 'Elegir núcleo / emulador' },
                { icon: 'fa-band-aid', label: 'Parchear ROM (IPS/BPS)' },
                { icon: 'fa-gamepad', label: 'Perfil de control' },
                { icon: 'fa-bolt', label: 'Lanzamiento directo' }
            ],
            [
                { icon: 'fa-folder-open', label: 'Ver ruta del archivo' },
                { icon: 'fa-cloud-arrow-up', label: 'Exportar copia local' },
                { icon: 'fa-eye-slash', label: 'Ocultar de la fila' },
                { icon: 'fa-rotate-left', label: 'Restablecer caché' }
            ]
        ],
        en: [
            [
                { icon: 'fa-pen', label: 'Rename title' },
                { icon: 'fa-star', label: 'Toggle favorite' },
                { icon: 'fa-clock', label: 'Activity log' },
                { icon: 'fa-trophy', label: 'View RA trophies' }
            ],
            [
                { icon: 'fa-wand-magic-sparkles', label: 'Auto-scrape art' },
                { icon: 'fa-image', label: 'Change box art' },
                { icon: 'fa-panorama', label: 'Change banner' },
                { icon: 'fa-clapperboard', label: 'Startup video' }
            ],
            [
                { icon: 'fa-microchip', label: 'Choose core / emulator' },
                { icon: 'fa-band-aid', label: 'Patch ROM (IPS/BPS)' },
                { icon: 'fa-gamepad', label: 'Controller profile' },
                { icon: 'fa-bolt', label: 'Direct launch' }
            ],
            [
                { icon: 'fa-folder-open', label: 'Inspect file path' },
                { icon: 'fa-cloud-arrow-up', label: 'Export local backup' },
                { icon: 'fa-eye-slash', label: 'Hide from row' },
                { icon: 'fa-rotate-left', label: 'Reset cache' }
            ]
        ]
    };

    const renderDs3Tab = (tabIdx) => {
        activeDs3Tab = tabIdx;
        ds3Tabs.forEach((b, i) => b.classList.toggle('active', i === tabIdx));
        if (!ds3Body) return;
        const items = ds3TabActions[currentLang][tabIdx] || [];
        ds3Body.innerHTML = items.map((item) => `
            <button type="button" class="ds3-touch-tile">
                <i class="fa-solid ${item.icon}" style="color:var(--accent);font-size:1rem;"></i>
                <span>${item.label}</span>
            </button>
        `).join('');
        ds3Body.querySelectorAll('.ds3-touch-tile').forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                playSfx('click1');
                showToast(items[idx].label);
            });
        });
    };

    const openDs3Modal = () => {
        const tile = simTiles[focusedGameIdx];
        if (!tile || !ds3Backdrop) return;
        document.getElementById('ds3GameTitle').textContent = tile.dataset.title;
        document.getElementById('ds3GameMeta').textContent = `Nintendo 3DS Options • ${tile.dataset.time}`;
        const badge = document.getElementById('ds3CartridgeBadge');
        badge.style.background = tile.dataset.color;
        document.getElementById('ds3CartridgeIcon').className = `fa-solid ${tile.dataset.icon}`;
        renderDs3Tab(0);
        ds3Backdrop.classList.add('open');
        ds3Backdrop.setAttribute('aria-hidden', 'false');
        playSfx('open', 0.65);
    };

    const closeDs3Modal = () => {
        if (!ds3Backdrop || !ds3Backdrop.classList.contains('open')) return;
        ds3Backdrop.classList.remove('open');
        ds3Backdrop.setAttribute('aria-hidden', 'true');
        playSfx('click2', 0.65);
    };

    document.getElementById('simOptionsBtn')?.addEventListener('click', openDs3Modal);
    document.getElementById('simOpen3dsBtn')?.addEventListener('click', openDs3Modal);
    document.getElementById('ds3CloseBtn')?.addEventListener('click', closeDs3Modal);
    document.getElementById('ds3ModalFavBtn')?.addEventListener('click', toggleFavSimGame);
    document.getElementById('ds3LaunchNowBtn')?.addEventListener('click', () => {
        closeDs3Modal();
        launchSimGame();
    });
    ds3Backdrop?.addEventListener('click', (e) => {
        if (e.target === ds3Backdrop) closeDs3Modal();
    });
    ds3Tabs.forEach((btn) => {
        btn.addEventListener('click', () => {
            playSfx('click1');
            renderDs3Tab(Number(btn.getAttribute('data-ds3-tab')));
        });
    });

    /* ----------------------------------------------------------------------
       8. Features Interactive Master-Detail Inspector (8 Micro-Demos)
       ---------------------------------------------------------------------- */
    const featureTiles = Array.from(document.querySelectorAll('#featuresDeck .feature-tile'));
    const inspectorCanvas = document.getElementById('inspectorDemoCanvas');
    const inspectorTitle = document.getElementById('inspectorTitle');
    const inspectorDesc = document.getElementById('inspectorDesc');
    const inspectorCounter = document.getElementById('inspectorCounter');
    const inspectorBadge = document.getElementById('inspectorBadge');
    let selectedFeatureIdx = 0;

    const featureMeta = [
        { keyT: 'f1_title', keyD: 'f1_desc', icon: 'fa-gamepad' },
        { keyT: 'f4_title', keyD: 'f4_desc', icon: 'fa-trophy' },
        { keyT: 'f3_title', keyD: 'f3_desc', icon: 'fa-microchip' },
        { keyT: 'f2_title', keyD: 'f2_desc', icon: 'fa-images' },
        { keyT: 'f5_title', keyD: 'f5_desc', icon: 'fa-clock-rotate-left' },
        { keyT: 'f7_title', keyD: 'f7_desc', icon: 'fa-cloud-arrow-down' },
        { keyT: 'f8_title', keyD: 'f8_desc', icon: 'fa-wand-magic-sparkles' },
        { keyT: 'f9_title', keyD: 'f9_desc', icon: 'fa-clapperboard' }
    ];

    const renderFeatureDemo = (idx) => {
        if (!inspectorCanvas) return;
        const isEs = currentLang === 'es';
        if (idx === 0) {
            inspectorCanvas.innerHTML = `
                <div class="demo-gamepad-pad">
                    <div class="demo-dpad">
                        <div></div><div class="demo-dpad-cell" data-k="up">▲</div><div></div>
                        <div class="demo-dpad-cell" data-k="left">◀</div><div class="demo-dpad-cell lit">●</div><div class="demo-dpad-cell" data-k="right">▶</div>
                        <div></div><div class="demo-dpad-cell" data-k="down">▼</div><div></div>
                    </div>
                    <div class="demo-abxy">
                        <div></div><button type="button" class="demo-btn-dot" data-ab="X">X</button><div></div>
                        <button type="button" class="demo-btn-dot" data-ab="Y">Y</button><div></div><button type="button" class="demo-btn-dot lit" data-ab="A">A</button>
                        <div></div><button type="button" class="demo-btn-dot" data-ab="B">B</button><div></div>
                    </div>
                </div>
                <span style="font-size:0.75rem;font-weight:800;color:var(--text-secondary);">${isEs ? 'Toca los botones para probar la respuesta táctil' : 'Tap buttons to test tactile controller response'}</span>
            `;
            inspectorCanvas.querySelectorAll('.demo-btn-dot, .demo-dpad-cell').forEach((b) => {
                b.addEventListener('click', () => {
                    inspectorCanvas.querySelectorAll('.lit').forEach((x) => x.classList.remove('lit'));
                    b.classList.add('lit');
                    playSfx('click1');
                });
            });
        } else if (idx === 1) {
            inspectorCanvas.innerHTML = `
                <div style="width:100%;display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                        <strong style="font-size:0.88rem;"><i class="fa-solid fa-trophy" style="color:#F59E0B;"></i> RetroAchievements • rcheevos</strong>
                        <span class="ra-pts-pill">250 PTS</span>
                    </div>
                    <div class="demo-progress-bar"><div class="demo-progress-fill" style="width:72%;"></div></div>
                    <button type="button" class="sim-prompt-btn" style="align-self:flex-start;" id="jumpToRaDemo">
                        <span class="nintendo-badge-key">A</span> ${isEs ? 'Abrir panel de logros' : 'Open achievements panel'}
                    </button>
                </div>
            `;
            document.getElementById('jumpToRaDemo')?.addEventListener('click', () => switchView(3));
        } else if (idx === 2) {
            inspectorCanvas.innerHTML = `
                <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
                    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                        <span class="mini-tag-pill"><i class="fa-solid fa-volume-high"></i> ${isEs ? 'Volumen' : 'Volume'}</span>
                        <span class="mini-tag-pill"><i class="fa-solid fa-sun"></i> ${isEs ? 'Brillo' : 'Brightness'}</span>
                        <span class="mini-tag-pill"><i class="fa-solid fa-music"></i> ${isEs ? 'Música' : 'Music'}</span>
                        <span class="mini-tag-pill"><i class="fa-solid fa-microchip"></i> CPU 42°C</span>
                    </div>
                    <button type="button" class="sim-prompt-btn" id="jumpToHubDemo">
                        <span class="nintendo-badge-key">A</span> ${isEs ? 'Probar COS HUB interactivo' : 'Try interactive COS HUB'}
                    </button>
                </div>
            `;
            document.getElementById('jumpToHubDemo')?.addEventListener('click', () => switchView(2));
        } else if (idx === 3) {
            inspectorCanvas.innerHTML = `
                <div style="width:100%;display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;">
                        <span><i class="fa-solid fa-cloud-arrow-down" style="color:var(--accent);"></i> ScreenScraper & SteamGridDB</span>
                        <span id="scrapePct">100%</span>
                    </div>
                    <div class="demo-progress-bar"><div class="demo-progress-fill" id="scrapeBar" style="width:100%;"></div></div>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <span class="mini-tag-pill">HD BoxArt</span>
                        <span class="mini-tag-pill">ClearLogo</span>
                        <span class="mini-tag-pill">${isEs ? 'Copia .zip' : 'Backup .zip'}</span>
                    </div>
                </div>
            `;
        } else if (idx === 4) {
            const heights = [42, 74, 58, 90, 66, 82, 48];
            const days = isEs ? ['L', 'M', 'X', 'J', 'V', 'S', 'D'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
            inspectorCanvas.innerHTML = `
                <div class="demo-bars">
                    ${heights.map((h, i) => `
                        <div class="demo-bar-col">
                            <div class="demo-bar-fill" style="height:${h}%;"></div>
                            <span>${days[i]}</span>
                        </div>
                    `).join('')}
                </div>
                <span style="font-size:0.76rem;font-weight:800;color:var(--accent);">${isEs ? 'Activity Log semanal • 23h 32m' : 'Weekly Activity Log • 23h 32m'}</span>
            `;
        } else if (idx === 5) {
            inspectorCanvas.innerHTML = `
                <div style="width:100%;display:flex;flex-direction:column;gap:8px;">
                    <div class="hub-tool-card" style="flex-direction:row;justify-content:space-between;align-items:center;">
                        <span style="font-size:0.8rem;font-weight:800;"><i class="fa-solid fa-circle-check" style="color:#10B981;"></i> RetroArch / Dolphin / PPSSPP</span>
                        <span class="version-pill">${isEs ? 'Oficial' : 'Official'}</span>
                    </div>
                    <span style="font-size:0.75rem;color:var(--text-secondary);font-weight:700;text-align:center;">
                        ${isEs ? 'Acceso directo a repositorios y descargas oficiales.' : 'Direct access to official emulator releases.'}
                    </span>
                </div>
            `;
        } else if (idx === 6) {
            inspectorCanvas.innerHTML = `
                <div style="width:100%;display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:800;">
                        <span>IPS / BPS / xDelta</span>
                        <span id="patchStatus" style="color:var(--accent);">${isEs ? 'Listo para parchear' : 'Ready to patch'}</span>
                    </div>
                    <div class="demo-progress-bar"><div class="demo-progress-fill" id="patchFill" style="width:24%;"></div></div>
                    <button type="button" class="sim-prompt-btn" id="runPatchSim" style="align-self:flex-start;">
                        <i class="fa-solid fa-wand-magic-sparkles"></i> ${isEs ? 'Simular parcheo en vivo' : 'Simulate live patch'}
                    </button>
                </div>
            `;
            document.getElementById('runPatchSim')?.addEventListener('click', () => {
                playSfx('click1');
                const bar = document.getElementById('patchFill');
                const st = document.getElementById('patchStatus');
                if (bar) bar.style.width = '100%';
                if (st) st.textContent = isEs ? '¡Parche aplicado!' : 'Patch applied!';
            });
        } else {
            inspectorCanvas.innerHTML = `
                <div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center;">
                    <div class="eshop-icon" style="width:56px;height:56px;font-size:1.4rem;">
                        <i class="fa-solid fa-clapperboard"></i>
                    </div>
                    <strong style="font-family:var(--font-display);font-size:0.95rem;">${isEs ? 'Intro cinematográfica por consola' : 'Per-console cinematic boot clip'}</strong>
                    <div class="nintendo-3dots"><span></span><span></span><span></span></div>
                </div>
            `;
        }
    };

    const renderFeatureInspector = (idx) => {
        selectedFeatureIdx = ((idx % featureMeta.length) + featureMeta.length) % featureMeta.length;
        featureTiles.forEach((t, i) => t.classList.toggle('selected', i === selectedFeatureIdx));
        const meta = featureMeta[selectedFeatureIdx];
        const dict = i18n[currentLang];
        if (inspectorTitle) inspectorTitle.textContent = dict[meta.keyT];
        if (inspectorDesc) inspectorDesc.textContent = dict[meta.keyD];
        if (inspectorCounter) inspectorCounter.textContent = `0${selectedFeatureIdx + 1} / 0${featureMeta.length}`;
        if (inspectorBadge) {
            inspectorBadge.innerHTML = `<i class="fa-solid ${meta.icon}"></i><span>${currentLang === 'es' ? 'INTERACTIVO' : 'INTERACTIVE'}</span>`;
        }
        renderFeatureDemo(selectedFeatureIdx);
    };

    featureTiles.forEach((tile) => {
        tile.addEventListener('click', () => {
            playSfx('click1');
            renderFeatureInspector(Number(tile.getAttribute('data-feat-idx')));
        });
    });

    document.getElementById('inspectorPrevBtn')?.addEventListener('click', () => {
        playSfx('click1');
        renderFeatureInspector(selectedFeatureIdx - 1);
    });
    document.getElementById('inspectorNextBtn')?.addEventListener('click', () => {
        playSfx('click1');
        renderFeatureInspector(selectedFeatureIdx + 1);
    });

    /* ----------------------------------------------------------------------
       9. COS HUB Live Interactive 7-Tab Overlay + Real Audio Player
       ---------------------------------------------------------------------- */
    const hubTabBtns = Array.from(document.querySelectorAll('[data-hub-tab]'));
    const hubPanes = Array.from(document.querySelectorAll('[data-hub-pane]'));

    hubTabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const t = Number(btn.getAttribute('data-hub-tab'));
            hubTabBtns.forEach((b, i) => b.classList.toggle('active', i === t));
            hubPanes.forEach((p, i) => p.classList.toggle('active', i === t));
            playSfx('click1', 0.55);
        });
    });

    // Volume & Brightness Sliders
    const hubVolSlider = document.getElementById('hubVolSlider');
    const hubVolVal = document.getElementById('hubVolVal');
    const hubBgAudio = document.getElementById('hubBgAudio');
    hubVolSlider?.addEventListener('input', () => {
        if (hubVolVal) hubVolVal.textContent = `${hubVolSlider.value}%`;
        if (hubBgAudio) hubBgAudio.volume = Number(hubVolSlider.value) / 100;
    });

    const hubBrightSlider = document.getElementById('hubBrightSlider');
    const hubBrightVal = document.getElementById('hubBrightVal');
    const hubWindow = document.getElementById('hubConsoleWindow');
    hubBrightSlider?.addEventListener('input', () => {
        const val = Number(hubBrightSlider.value);
        if (hubBrightVal) hubBrightVal.textContent = `${val}%`;
        if (hubWindow) hubWindow.style.filter = `brightness(${0.55 + (val / 100) * 0.48})`;
    });

    // Do Not Disturb Toggle
    const hubDndBtn = document.getElementById('hubDndBtn');
    const hubDndState = document.getElementById('hubDndState');
    hubDndBtn?.addEventListener('click', () => {
        const isActive = hubDndBtn.classList.toggle('active');
        if (hubDndState) {
            const key = isActive ? 'hub_on' : 'hub_off';
            hubDndState.setAttribute('data-i18n', key);
            hubDndState.textContent = i18n[currentLang][key];
        }
        playSfx('click1');
    });

    // Real Audio Player inside COS HUB
    const hubTracks = [
        { title: 'COS Ambient Theme', src: 'm4a/cos_launcher_background.m4a' },
        { title: 'Modern Videogames', src: 'm4a/davinci_modern_videogames.mp3' }
    ];
    let currentTrackIdx = 0;
    const hubPlayPause = document.getElementById('hubPlayPause');
    const hubPlayIcon = document.getElementById('hubPlayIcon');
    const hubTrackName = document.getElementById('hubTrackName');
    const hubTimeText = document.getElementById('hubTimeText');
    const hubMusicSeek = document.getElementById('hubMusicSeek');
    const hubEqBars = document.getElementById('hubEqBars');

    const fmtSec = (s) => {
        if (!Number.isFinite(s)) return '00:00';
        const m = Math.floor(s / 60);
        const sec = Math.floor(s % 60);
        return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    };

    const setPlayingUi = (playing) => {
        if (hubPlayIcon) hubPlayIcon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
        hubEqBars?.classList.toggle('playing', playing);
    };

    const loadHubTrack = (idx, autoPlay) => {
        currentTrackIdx = ((idx % hubTracks.length) + hubTracks.length) % hubTracks.length;
        const tr = hubTracks[currentTrackIdx];
        if (hubTrackName) hubTrackName.textContent = tr.title;
        if (hubBgAudio) {
            hubBgAudio.src = tr.src;
            hubBgAudio.volume = hubVolSlider ? Number(hubVolSlider.value) / 100 : 0.75;
            if (autoPlay) {
                hubBgAudio.play().then(() => setPlayingUi(true)).catch(() => setPlayingUi(false));
            } else {
                setPlayingUi(false);
            }
        }
    };

    hubPlayPause?.addEventListener('click', () => {
        if (!hubBgAudio) return;
        if (hubBgAudio.paused) {
            hubBgAudio.volume = hubVolSlider ? Number(hubVolSlider.value) / 100 : 0.75;
            hubBgAudio.play().then(() => setPlayingUi(true)).catch(() => {});
        } else {
            hubBgAudio.pause();
            setPlayingUi(false);
        }
    });

    document.getElementById('hubPrevTrack')?.addEventListener('click', () => {
        playSfx('click1');
        loadHubTrack(currentTrackIdx - 1, hubBgAudio && !hubBgAudio.paused);
    });
    document.getElementById('hubNextTrack')?.addEventListener('click', () => {
        playSfx('click1');
        loadHubTrack(currentTrackIdx + 1, hubBgAudio && !hubBgAudio.paused);
    });

    hubBgAudio?.addEventListener('timeupdate', () => {
        if (!hubBgAudio.duration) return;
        const pct = (hubBgAudio.currentTime / hubBgAudio.duration) * 100;
        if (hubMusicSeek) hubMusicSeek.value = pct.toFixed(1);
        if (hubTimeText) hubTimeText.textContent = `${fmtSec(hubBgAudio.currentTime)} / ${fmtSec(hubBgAudio.duration)}`;
    });

    hubBgAudio?.addEventListener('ended', () => {
        loadHubTrack(currentTrackIdx + 1, true);
    });

    hubMusicSeek?.addEventListener('input', () => {
        if (!hubBgAudio || !hubBgAudio.duration) return;
        hubBgAudio.currentTime = (Number(hubMusicSeek.value) / 100) * hubBgAudio.duration;
    });

    /* ----------------------------------------------------------------------
       10. RetroAchievements Interactive 10-Trophy Deck
       ---------------------------------------------------------------------- */
    const raData = [
        { icon: 'fa-trophy', pts: '5 PTS', pct: 50, cnt: '25 / 50', es: ['Primer campeón', 'Gana tu primera batalla'], en: ['First Champion', 'Win your first battle'] },
        { icon: 'fa-bolt', pts: '10 PTS', pct: 54, cnt: '27 / 50', es: ['Velocidad Máxima', 'Supera el récord'], en: ['Max Speed', 'Beat the time record'] },
        { icon: 'fa-shield-halved', pts: '15 PTS', pct: 58, cnt: '29 / 50', es: ['Escudo Inquebrantable', 'Bloquea diez ataques'], en: ['Unbreakable Shield', 'Block ten attacks'] },
        { icon: 'fa-fire', pts: '20 PTS', pct: 64, cnt: '32 / 50', es: ['Poder Elemental', 'Domina los elementos'], en: ['Elemental Power', 'Master the elements'] },
        { icon: 'fa-skull', pts: '25 PTS', pct: 70, cnt: '35 / 50', es: ['Cazador Supremo', 'Vence al jefe'], en: ['Supreme Hunter', 'Defeat the boss'] },
        { icon: 'fa-crown', pts: '30 PTS', pct: 76, cnt: '38 / 50', es: ['Corona Legendaria', 'Consigue el trono'], en: ['Legendary Crown', 'Claim the throne'] },
        { icon: 'fa-gem', pts: '10 PTS', pct: 80, cnt: '40 / 50', es: ['Gema Oculta', 'Encuentra el secreto'], en: ['Hidden Gem', 'Find the secret'] },
        { icon: 'fa-medal', pts: '25 PTS', pct: 86, cnt: '43 / 50', es: ['Estratega Maestro', 'Plan perfecto ejecutado'], en: ['Master Strategist', 'Execute a flawless plan'] },
        { icon: 'fa-award', pts: '50 PTS', pct: 94, cnt: '47 / 50', es: ['Coleccionista experto', 'Reúne todos los objetos'], en: ['Expert Collector', 'Gather every item'] },
        { icon: 'fa-star', pts: '50 PTS', pct: 100, cnt: '50 / 50', es: ['Perfección total', 'Alcanza el nivel cien'], en: ['Total Perfection', 'Reach level one hundred'] }
    ];

    const raBtns = Array.from(document.querySelectorAll('#raTrophyGrid .ra-trophy-btn'));
    const raIcon = document.getElementById('raSelectedIcon');
    const raTitle = document.getElementById('raSelectedTitle');
    const raDesc = document.getElementById('raSelectedDesc');
    const raPts = document.getElementById('raSelectedPts');
    const raFill = document.getElementById('raProgressFill');
    const raCount = document.getElementById('raProgressCount');
    let selectedRaIdx = 0;

    const renderRaSelection = (idx) => {
        selectedRaIdx = ((idx % raData.length) + raData.length) % raData.length;
        const item = raData[selectedRaIdx];
        raBtns.forEach((b, i) => b.classList.toggle('selected', i === selectedRaIdx));
        if (raIcon) {
            raIcon.innerHTML = `<i class="fa-solid ${item.icon}"></i>`;
            raIcon.style.transform = 'scale(1.14)';
            setTimeout(() => { raIcon.style.transform = 'scale(1)'; }, 180);
        }
        if (raTitle) raTitle.textContent = item[currentLang][0];
        if (raDesc) raDesc.textContent = item[currentLang][1];
        if (raPts) raPts.textContent = item.pts;
        if (raFill) raFill.style.width = `${item.pct}%`;
        if (raCount) raCount.textContent = item.cnt;
    };

    raBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            playSfx('click1', 0.6);
            renderRaSelection(Number(btn.getAttribute('data-ra-idx')));
        });
    });

    /* ----------------------------------------------------------------------
       11. FAQ Nintendo Settings Accordion
       ---------------------------------------------------------------------- */
    const faqItems = Array.from(document.querySelectorAll('.faq-accordion-item'));
    faqItems.forEach((item) => {
        const qBtn = item.querySelector('.faq-q-btn');
        qBtn?.addEventListener('click', () => {
            const wasOpen = item.classList.contains('open');
            faqItems.forEach((other) => other.classList.remove('open'));
            if (!wasOpen) item.classList.add('open');
            playSfx('click1', 0.55);
        });
    });

    /* ----------------------------------------------------------------------
       12. Mini Particle Canvas inside Live Wallpaper Teaser Strip
       ---------------------------------------------------------------------- */
    const wpCanvas = document.getElementById('wpMiniCanvas');
    const wpCtx = wpCanvas ? wpCanvas.getContext('2d') : null;
    const wpSymbols = ['A', 'B', 'X', 'Y', '△', '○', '✕', '□'];
    const wpParticles = Array.from({ length: 18 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vy: 0.0007 + Math.random() * 0.0014,
        vx: (Math.random() - 0.5) * 0.0005,
        size: 12 + Math.random() * 12,
        sym: wpSymbols[Math.floor(Math.random() * wpSymbols.length)],
        alpha: 0.22 + Math.random() * 0.45
    }));

    const resizeWpCanvas = () => {
        if (!wpCanvas) return;
        const rect = wpCanvas.parentElement?.getBoundingClientRect();
        if (!rect || rect.width === 0) return;
        wpCanvas.width = rect.width;
        wpCanvas.height = rect.height;
    };

    const tickWpCanvas = () => {
        if (wpCanvas && wpCtx && activeViewIdx === 4 && wpCanvas.width > 0) {
            wpCtx.clearRect(0, 0, wpCanvas.width, wpCanvas.height);
            const accent = getComputedStyle(root).getPropertyValue('--accent').trim() || '#00A8D6';
            wpCtx.fillStyle = accent;
            wpParticles.forEach((p) => {
                p.y -= p.vy;
                p.x += p.vx;
                if (p.y < -0.1) { p.y = 1.1; p.x = Math.random(); }
                if (p.x < 0) p.x = 1;
                if (p.x > 1) p.x = 0;
                wpCtx.globalAlpha = p.alpha;
                wpCtx.font = `800 ${p.size}px Nunito, sans-serif`;
                wpCtx.fillText(p.sym, p.x * wpCanvas.width, p.y * wpCanvas.height);
            });
            wpCtx.globalAlpha = 1;
        }
        requestAnimationFrame(tickWpCanvas);
    };
    window.addEventListener('resize', resizeWpCanvas);
    requestAnimationFrame(tickWpCanvas);

    /* ----------------------------------------------------------------------
       13. Console Keyboard Navigation (L/R tabs, Arrows, A/B, T Shell, D Theme)
       ---------------------------------------------------------------------- */
    document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;

        if (e.key === 'Escape' || e.key.toLowerCase() === 'b') {
            if (ds3Backdrop?.classList.contains('open')) {
                e.preventDefault();
                closeDs3Modal();
                return;
            }
        }

        const key = e.key.toLowerCase();
        if (key === 'l' || key === 'q') {
            switchView(activeViewIdx - 1);
        } else if (key === 'r' || key === 'e') {
            switchView(activeViewIdx + 1);
        } else if (key === 't') {
            const nextShell = root.getAttribute('data-shell') === 'switch' ? 'cocoon' : 'switch';
            document.querySelector(`[data-shell-set="${nextShell}"]`)?.click();
        } else if (key === 'd') {
            toggleTheme();
        } else if (e.key === 'ArrowRight') {
            if (activeViewIdx === 0) focusSimGame(focusedGameIdx + 1);
            else if (activeViewIdx === 1) { playSfx('click1'); renderFeatureInspector(selectedFeatureIdx + 1); }
            else if (activeViewIdx === 3) { playSfx('click1'); renderRaSelection(selectedRaIdx + 1); }
        } else if (e.key === 'ArrowLeft') {
            if (activeViewIdx === 0) focusSimGame(focusedGameIdx - 1);
            else if (activeViewIdx === 1) { playSfx('click1'); renderFeatureInspector(selectedFeatureIdx - 1); }
            else if (activeViewIdx === 3) { playSfx('click1'); renderRaSelection(selectedRaIdx - 1); }
        } else if ((key === 'a' || e.key === 'Enter') && activeViewIdx === 0 && !ds3Backdrop?.classList.contains('open')) {
            if (document.activeElement === document.body) launchSimGame();
        } else if ((e.key === '+' || key === 'o') && activeViewIdx === 0) {
            openDs3Modal();
        } else if (key === 'y' && activeViewIdx === 0) {
            toggleFavSimGame();
        }
    });

    /* ----------------------------------------------------------------------
       14. Initial Boot Hydration
       ---------------------------------------------------------------------- */
    updateDockSvgStrokes();
    focusSimGame(0, true);
    renderFeatureInspector(0);
    renderRaSelection(0);
    renderDs3Tab(0);
})();
