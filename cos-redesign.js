/* ==========================================================================
   COS Launcher — App-Synced 3D Interactive Engine
   1. Exact CosAnimatedDotGrid Canvas (from CosBackgrounds.kt)
   2. Exact Die-Cut Sticker Icons (from CosIconSystem.kt)
   3. Three.js 3D Floating Console Artifacts
   4. 3D Handheld Console + 3D Coverflow Carousel
   5. Interactive 3D COS HUB Overlay Simulator (with BGM m4a player)
   6. 3D RetroAchievements Ring + COS Dock + Light/Dark + ES/EN
   ========================================================================== */

(() => {
    'use strict';

    /* ----------------------------------------------------------------------
       1. Exact Die-Cut Sticker SVG Renderer (Ported from CosIconSystem.kt)
       ---------------------------------------------------------------------- */
    const STICKER_DEFS = {
        news: {
            colorTop: '#34D399', colorBottom: '#059669',
            silhouette: '<rect x="4" y="4.6" width="16" height="11.8" rx="3.2"/><path d="M9.8 15.8 L12 19.8 L14.2 15.8 Z"/>',
            inner: '<rect x="6.8" y="8" width="10.4" height="2.1" rx="1.05" fill="#fff"/><rect x="6.8" y="11.8" width="6.4" height="2.1" rx="1.05" fill="#fff"/>'
        },
        store: {
            colorTop: '#FB923C', colorBottom: '#EA580C',
            silhouette: '<rect x="8.4" y="4.4" width="7.2" height="5.6" rx="3.6"/><rect x="5" y="8.4" width="14" height="11.2" rx="3.2"/>',
            inner: '<rect x="10" y="6.2" width="4" height="2.4" rx="1.2" fill="#fff"/><path d="M8.5 12.2 Q12 16.5 15.5 12.2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
        },
        gallery: {
            colorTop: '#38BDF8', colorBottom: '#0284C7',
            silhouette: '<rect x="4.2" y="5.4" width="15.6" height="13.2" rx="3.4"/>',
            inner: '<circle cx="8.4" cy="9.4" r="1.7" fill="#fff"/><path d="M6.4 16 L10.4 11.8 L13.2 14.2 L15.6 11.4 L17.8 16 Z" fill="#fff"/>'
        },
        gamepad: {
            colorTop: '#4ADE80', colorBottom: '#16A34A',
            silhouette: '<path d="M7.4 7.2 L16.6 7.2 C19.4 7.2 20.6 10 20.2 14.6 C19.9 17.6 18 18.4 16.2 16.6 L14.8 15.2 L9.2 15.2 L7.8 16.6 C6 18.4 4.1 17.6 3.8 14.6 C3.4 10 4.6 7.2 7.4 7.2 Z"/>',
            inner: '<line x1="6.8" y1="11.5" x2="10.4" y2="11.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><line x1="8.6" y1="9.7" x2="8.6" y2="13.3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="15.6" cy="10.4" r="1.15" fill="#fff"/><circle cx="17.4" cy="12.2" r="1.15" fill="#fff"/>'
        },
        achievements: {
            colorTop: '#FBBF24', colorBottom: '#D97706',
            silhouette: '<rect x="4.2" y="6.2" width="4.2" height="5" rx="2.1"/><rect x="15.6" y="6.2" width="4.2" height="5" rx="2.1"/><path d="M7 4.6 H17 V9.6 C17 12.6 14.8 13.6 12 13.6 C9.2 13.6 7 12.6 7 9.6 Z"/><rect x="10.4" y="12.6" width="3.2" height="4.8" rx="1.2"/><rect x="7.8" y="16.4" width="8.4" height="3" rx="1.5"/>',
            inner: '<rect x="5.45" y="7.45" width="1.65" height="2.45" rx="0.82" fill="#fff"/><rect x="16.9" y="7.45" width="1.65" height="2.45" rx="0.82" fill="#fff"/><path d="M9.0 6.2 H15.0 V9.2 C15.0 11.1 13.7 11.9 12.0 11.9 C10.3 11.9 9.0 11.1 9.0 9.2 Z" fill="#fff"/>'
        },
        settings: {
            colorTop: '#64748B', colorBottom: '#475569',
            silhouette: '<circle cx="12" cy="12" r="5.6"/><circle cx="17.8" cy="12" r="2.3"/><circle cx="14.9" cy="17.0" r="2.3"/><circle cx="9.1" cy="17.0" r="2.3"/><circle cx="6.2" cy="12" r="2.3"/><circle cx="9.1" cy="7.0" r="2.3"/><circle cx="14.9" cy="7.0" r="2.3"/>',
            inner: '<circle cx="12" cy="12" r="3" fill="#fff"/>'
        },
        music: {
            colorTop: '#A78BFA', colorBottom: '#7C3AED',
            silhouette: '<path d="M9.4 6.2 L18 4.8 V15.2 H15.2 V8.4 L11.6 9 V16.6 H9.4 Z"/><ellipse cx="8.4" cy="16.4" rx="3.2" ry="2.8"/><ellipse cx="15.4" cy="15.0" rx="3.2" ry="2.8"/>',
            inner: '<circle cx="8.4" cy="16.4" r="1.3" fill="#fff"/><circle cx="15.4" cy="15" r="1.3" fill="#fff"/>'
        },
        search: {
            colorTop: '#38BDF8', colorBottom: '#0369A1',
            silhouette: '<circle cx="10.3" cy="10.3" r="5.9"/><path d="M13.6 13.6 L19.2 19.2 L17.2 19.8 L12.4 15 Z"/>',
            inner: '<circle cx="10.3" cy="10.3" r="3.2" fill="#fff"/>'
        },
        overlay: {
            colorTop: '#22D3EE', colorBottom: '#0891B2',
            silhouette: '<rect x="4.4" y="5.4" width="15.2" height="13.2" rx="3.8"/>',
            inner: '<rect x="7.2" y="8.2" width="9.6" height="4.4" rx="1.6" fill="#fff"/><rect x="9" y="14" width="6" height="1.8" rx="0.9" fill="#fff" opacity="0.88"/>'
        },
        scraper: {
            colorTop: '#A78BFA', colorBottom: '#7C6CF6',
            silhouette: '<path d="M12 4.4 Q12.8 11.2 19.6 12 Q12.8 12.8 12 19.6 Q11.2 12.8 4.4 12 Q11.2 11.2 12 4.4 Z"/>',
            inner: '<circle cx="12" cy="12" r="1.9" fill="#fff"/>'
        },
        console: {
            colorTop: '#818CF8', colorBottom: '#6366F1',
            silhouette: '<rect x="3.8" y="6.6" width="16.4" height="10.8" rx="4.8"/>',
            inner: '<rect x="8.2" y="8.8" width="7.6" height="6.4" rx="1.4" fill="#fff"/><circle cx="6.2" cy="12" r="1.1" fill="#fff"/><circle cx="17.8" cy="12" r="1.1" fill="#fff"/>'
        },
        all_apps: {
            colorTop: '#38BDF8', colorBottom: '#0EA5E9',
            silhouette: '<rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.2"/>',
            inner: '<rect x="7.4" y="7.4" width="3.4" height="3.4" rx="1.2" fill="#fff"/><rect x="13.2" y="7.4" width="3.4" height="3.4" rx="1.2" fill="#fff"/><rect x="7.4" y="13.2" width="3.4" height="3.4" rx="1.2" fill="#fff"/><rect x="13.2" y="13.2" width="3.4" height="3.4" rx="1.2" fill="#fff"/>'
        },
        play: {
            colorTop: '#38BDF8', colorBottom: '#0EA5E9',
            silhouette: '<path d="M7.4 5.4 L19.2 12 L7.4 18.6 Z"/>',
            inner: '<path d="M9.8 9.2 L14.8 12 L9.8 14.8 Z" fill="#fff"/>'
        },
        volume: {
            colorTop: '#38BDF8', colorBottom: '#0EA5E9',
            silhouette: '<rect x="4.6" y="5.4" width="14.8" height="13.2" rx="4.2"/>',
            inner: '<path d="M7.4 10.4 H9.8 L13 8 V16 L9.8 13.6 H7.4 Z" fill="#fff"/><path d="M14.5 9.8 Q16.5 12 14.5 14.2" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>'
        },
        brightness: {
            colorTop: '#FBBF24', colorBottom: '#F59E0B',
            silhouette: '<circle cx="12" cy="12" r="5.4"/><circle cx="18" cy="12" r="1.9"/><circle cx="16.2" cy="16.2" r="1.9"/><circle cx="12" cy="18" r="1.9"/><circle cx="7.8" cy="16.2" r="1.9"/><circle cx="6" cy="12" r="1.9"/><circle cx="7.8" cy="7.8" r="1.9"/><circle cx="12" cy="6" r="1.9"/><circle cx="16.2" cy="7.8" r="1.9"/>',
            inner: '<circle cx="12" cy="12" r="3" fill="#fff"/>'
        },
        home: {
            colorTop: '#38BDF8', colorBottom: '#7C6CF6',
            silhouette: '<path d="M12 4.4 L4.4 10.6 C3.9 11 4.2 12 4.8 12 H6.2 V18.2 C6.2 19 6.9 19.6 7.7 19.6 H16.3 C17.1 19.6 17.8 19 17.8 18.2 V12 H19.2 C19.8 12 20.1 11 19.6 10.6 Z"/>',
            inner: '<rect x="10.1" y="13.2" width="3.8" height="4.4" rx="1.6" fill="#fff"/>'
        },
        info: {
            colorTop: '#60A5FA', colorBottom: '#4F46E5',
            silhouette: '<circle cx="12" cy="12" r="7.8"/>',
            inner: '<circle cx="12" cy="8.2" r="1.25" fill="#fff"/><rect x="10.85" y="10.9" width="2.3" height="5.6" rx="1.15" fill="#fff"/>'
        },
        download: {
            colorTop: '#34D399', colorBottom: '#10B981',
            silhouette: '<rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.6"/>',
            inner: '<line x1="12" y1="7.8" x2="12" y2="14.4" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/><path d="M9 11.8 L12 14.9 L15 11.8" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><line x1="8.4" y1="16.6" x2="15.6" y2="16.6" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/>'
        }
    };

    const renderCosStickers = () => {
        let uid = 0;
        document.querySelectorAll('[data-cos-sticker]').forEach((el) => {
            const key = el.getAttribute('data-cos-sticker');
            const size = parseInt(el.getAttribute('data-size') || '28', 10);
            const def = STICKER_DEFS[key];
            if (!def) return;
            uid += 1;
            const gradId = `cosGrad_${key}_${uid}`;
            el.innerHTML = `
                <svg class="cos-sticker" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
                    <defs>
                        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="${def.colorTop}"/>
                            <stop offset="100%" stop-color="${def.colorBottom}"/>
                        </linearGradient>
                    </defs>
                    <g stroke="#FFFFFF" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="#FFFFFF">
                        ${def.silhouette}
                    </g>
                    <g fill="url(#${gradId})">
                        ${def.silhouette}
                    </g>
                    ${def.inner}
                </svg>
            `;
        });
    };

    /* ----------------------------------------------------------------------
       2. Bilingual Dictionary (ES default / EN toggle)
       ---------------------------------------------------------------------- */
    const I18N = {
        es: {
            nav_home: 'Inicio',
            nav_library: 'Biblioteca 3D',
            nav_hub: 'COS HUB',
            nav_achievements: 'Logros',
            nav_downloads: 'Descargas',
            nav_wallpaper: 'Live Wallpaper',
            nav_cta: 'Descargar',

            hero_badge: 'v1.1.6 · Android 9.0+ · Gratis y sin anuncios',
            hero_title_1: 'Tus juegos,',
            hero_title_2: 'en una consola limpia.',
            hero_subtitle:
                'Organiza juegos de Android y emuladores con navegación nativa para controles, biblioteca 3D, logros de RetroAchievements y panel rápido en partida.',
            hero_btn_dl: 'Descargar en Google Play',
            hero_btn_explore: 'Explorar paneles y 2D',

            dock_home_title: 'Inicio',
            stats_eyebrow: 'PANELES INTERACTIVOS · ESTADÍSTICAS 2D',
            stats_title_1: 'Tu actividad,',
            stats_title_2: 'en gráficas limpias.',
            stats_desc: 'Ventanas flotantes y diagramas 2D interactivos para visualizar sesiones de juego, distribución de biblioteca y rendimiento sin saturar la interfaz.',
            chart_cols_title: 'Actividad por Columnas',
            chart_tab_week: 'Semana',
            chart_tab_consoles: 'Sistemas',
            chart_tab_trophies: 'Logros',
            chart_donut_title: 'Diagrama Circular de Colección',
            leg_emu: 'Emuladores',
            leg_nat: 'Android Nativos',
            leg_ports: 'Ports & Indie',
            leg_fav: 'Favoritos',
            gauge_ui: 'Fluidez UI',
            gauge_ram: 'Huella RAM',
            gauge_ads: 'Sin anuncios',
            tab_news_h: 'Novedades Gaming',
            tab_store_h: 'COS Store & Complementos',
            tab_gallery_h: 'Galería de COS Launcher',
            tab_gamepad_h: 'Mandos y Controles',
            tab_settings_h: 'Configuración de Consola',
            tab_info_h: 'Información de COS Launcher',
            filter_all: 'Todos',
            filter_dev: 'COS Updates',
            filter_handheld: 'Portátiles',

            tab_home: 'Inicio',
            tab_library: 'Biblioteca',
            tab_settings: 'Ajustes',
            zoom_hint: 'Ampliar',

            screens: [
                {
                    caption: 'Inicio — Carrusel fluido con fondos dinámicos y accesos rápidos en el dock flotante.',
                    chipLeft: 'Navegación 100% con mando',
                    chipRight: 'Dock de stickers troquelados'
                },
                {
                    caption: 'Biblioteca — Todas tus consolas y carátulas HD organizadas con filtros al instante.',
                    chipLeft: 'Carátulas HD automáticas',
                    chipRight: 'Vista XMB y cuadrícula'
                },
                {
                    caption: 'Configuración — Ajustes de consola claros para Wi-Fi, Bluetooth, ROMs y apariencia.',
                    chipLeft: 'Modo Claro y Oscuro',
                    chipRight: 'Listo para TV y portátiles'
                }
            ],

            lib_eyebrow: 'BIBLIOTECA Y SCRAPER HD',
            lib_title_1: 'Explora tu colección',
            lib_title_2: 'con fluidez 3D.',
            lib_desc: 'Gira el carrusel o usa las flechas. Cada título obtiene su portada HD, banner y metadatos automáticamente desde ScreenScraper y SteamGridDB.',

            hub_eyebrow: 'PANEL EN PARTIDA · COS HUB',
            hub_title_1: 'Todo a mano,',
            hub_title_2: 'sin salir del juego.',
            hub_desc: 'Abre COS HUB sobre cualquier juego o emulador para controlar sonido, brillo, música, notas, guías web y telemetría.',
            hub_f1_t: 'Jugando ahora & Logros en vivo',
            hub_f1_d: 'Consulta el título activo y tu progreso en RetroAchievements sin pausar ni cerrar el emulador.',
            hub_f2_t: 'Sliders Aurora de Brillo y Volumen',
            hub_f2_d: 'Ajusta brillo, volumen, No molestar y toma notas rápidas directamente en pantalla.',
            hub_f3_t: 'Reproductor BGM y Telemetría',
            hub_f3_d: 'Reproduce tu banda sonora ambiental, consulta batería del mando y temperaturas de CPU/batería.',

            ra_eyebrow: 'MOTOR RCHEEVOS · RETROACHIEVEMENTS',
            ra_title_1: 'Cada hazaña cuenta',
            ra_title_2: 'en tiempo real.',
            ra_desc: 'Sincroniza tu cuenta de RetroAchievements para seguir puntos, trofeos desbloqueados y porcentaje completado desde el menú y COS HUB.',

            dock_items: [
                { title: 'Novedades RSS', desc: 'Mantente al día con tus fuentes y noticias gaming sin salir del launcher.' },
                { title: 'Tienda COS Store', desc: 'Explora complementos oficiales, paquetes de sonido, emuladores y ports.' },
                { title: 'Álbum y Galería', desc: 'Revisa tus capturas de pantalla y recuerdos de tus partidas en un solo lugar.' },
                { title: 'Mandos y Controles', desc: 'Prueba tus botones, sticks, vibración háptica y batería del control conectado.' },
                { title: 'Logros', desc: 'Consulta tus trofeos, puntos y porcentaje completado de RetroAchievements.' },
                { title: 'Ajustes de Consola', desc: 'Configura Wi-Fi, Bluetooth, rutas de ROMs, tema claro/oscuro y apariencia.' }
            ],

            dl_eyebrow: 'DESCARGAS OFICIALES',
            dl_title_1: 'Listo para tu',
            dl_title_2: 'dispositivo Android',
            dl_desc: 'Instalación verificada en Google Play y complementos oficiales sin publicidad.',

            dl1_badge: 'TIENDA OFICIAL',
            dl1_title: 'COS Launcher',
            dl1_desc: 'Instala y actualiza automáticamente desde Google Play Store.',
            dl1_s1: 'Juegos ilimitados',
            dl1_s2: '100% sin anuncios',
            dl1_s3: 'Hasta 2 consolas gratis',
            dl1_s4: 'Verificado por Play Protect',
            dl1_btn: 'Abrir en Google Play',
            dl1_note: 'Pago único opcional de $1.50 USD para consolas ilimitadas. Cero suscripciones.',

            dl2_badge: 'PLUGIN OFICIAL',
            dl2_title: 'COS Store Complements',
            dl2_desc: 'Amplía la tienda integrada con nuevas secciones de sonidos, emuladores y ports.',
            dl2_s1: 'Sonidos de interfaz y temas',
            dl2_s2: 'Accesos a emuladores y ports',
            dl2_s3: 'Integración automática al instalar',
            dl2_btn: 'Descargar APK',

            wp_title: 'Conceptual Live Wallpaper',
            wp_desc: 'Lleva el motor de partículas interactivo con 6 estilos visuales (Gamer, Cósmico, Código, Runas, Kanjis) a tu pantalla de Android.',
            wp_btn: 'Explorar Wallpaper',

            faq_eyebrow: 'PREGUNTAS FRECUENTES',
            faq_title_1: 'Dudas rápidas,',
            faq_title_2: 'respuestas claras',
            faq_q1: '¿Qué dispositivos Android son compatibles?',
            faq_a1: 'Funciona desde Android 9.0 en adelante. Está optimizado para consolas portátiles (Ayn Odin, Retroid Pocket, Anbernic, Logitech G Cloud), smartphones, tablets y Android TV.',
            faq_q2: '¿Incluye juegos o emuladores preinstalados?',
            faq_a2: 'No. COS Launcher es una interfaz visual (frontend) que organiza tus propios emuladores y juegos legalmente adquiridos con carátulas HD y lanzamiento directo.',
            faq_q3: '¿Es gratis o requiere suscripción?',
            faq_a3: 'Es 100% gratis y sin anuncios con juegos ilimitados, scraping, overlay y hasta 2 consolas. Si deseas agregar más de 2 consolas, existe un pago único de $1.50 USD sin suscripciones.',
            faq_q4: '¿Cómo se descargan las portadas y metadatos?',
            faq_a4: 'Puedes conectar tus cuentas y claves API de ScreenScraper y SteamGridDB directamente desde los ajustes para descargar iconos HD, banners y detalles automáticamente.',
            faq_q5: '¿Cómo funciona RetroAchievements?',
            faq_a5: 'Solo vincula tu cuenta desde la app. COS Launcher usa el motor oficial rcheevos para mostrar tu avance en el menú y consultar logros desde COS HUB durante la partida.',

            support_title: 'Desarrollo independiente, sin anuncios.',
            support_desc: 'COS Launcher está creado con dedicación para ofrecer una experiencia de consola ligera y cuidada. Si te acompaña en tus partidas, puedes apoyar el proyecto en Ko-fi.',
            support_kofi: 'Apoyar en Ko-fi',
            support_yt: 'YouTube',

            footer_rights: '© 2026 COS Launcher.',
            footer_dev: 'Desarrollado por',
            hint_switch: 'Cambiar vista',
            hint_zoom: 'Ampliar'
        },
        en: {
            nav_home: 'Home',
            nav_library: '3D Library',
            nav_hub: 'COS HUB',
            nav_achievements: 'Trophies',
            nav_downloads: 'Download',
            nav_wallpaper: 'Live Wallpaper',
            nav_cta: 'Download',

            hero_badge: 'v1.1.6 · Android 9.0+ · Free & Ad-Free',
            hero_title_1: 'Your games,',
            hero_title_2: 'in a clean console.',
            hero_subtitle:
                'Organize Android games and emulators with native gamepad navigation, a 3D library, RetroAchievements, and an in-game quick overlay.',
            hero_btn_dl: 'Get it on Google Play',
            hero_btn_explore: 'Explore 2D Panels',

            dock_home_title: 'Home',
            stats_eyebrow: 'INTERACTIVE PANELS · 2D ANALYTICS',
            stats_title_1: 'Your activity,',
            stats_title_2: 'in clean 2D charts.',
            stats_desc: 'Floating windows and interactive 2D charts showing play sessions, library breakdown, and system telemetry without visual clutter.',
            chart_cols_title: 'Column Activity Chart',
            chart_tab_week: 'Week',
            chart_tab_consoles: 'Systems',
            chart_tab_trophies: 'Trophies',
            chart_donut_title: 'Collection Donut Diagram',
            leg_emu: 'Emulators',
            leg_nat: 'Android Native',
            leg_ports: 'Ports & Indie',
            leg_fav: 'Favorites',
            gauge_ui: 'Smooth UI',
            gauge_ram: 'RAM Footprint',
            gauge_ads: 'Zero Ads',
            tab_news_h: 'Gaming News Feed',
            tab_store_h: 'COS Store & Add-ons',
            tab_gallery_h: 'COS Launcher Gallery',
            tab_gamepad_h: 'Controllers & Input',
            tab_settings_h: 'Console Settings',
            tab_info_h: 'About COS Launcher',
            filter_all: 'All',
            filter_dev: 'COS Updates',
            filter_handheld: 'Handhelds',

            tab_home: 'Home',
            tab_library: 'Library',
            tab_settings: 'Settings',
            zoom_hint: 'Expand',

            screens: [
                {
                    caption: 'Home — Smooth carousel with dynamic backdrops and die-cut floating dock shortcuts.',
                    chipLeft: '100% controller navigation',
                    chipRight: 'Die-cut sticker dock'
                },
                {
                    caption: 'Library — All your consoles and HD cover art neatly organized with instant filters.',
                    chipLeft: 'Automatic HD artwork',
                    chipRight: 'XMB & grid views'
                },
                {
                    caption: 'Settings — Crisp console controls for Wi-Fi, Bluetooth, ROM paths, and appearance.',
                    chipLeft: 'Light & Dark modes',
                    chipRight: 'Built for handhelds & TV'
                }
            ],

            lib_eyebrow: 'HD LIBRARY & SCRAPER',
            lib_title_1: 'Browse your collection',
            lib_title_2: 'in fluid 3D.',
            lib_desc: 'Spin the carousel or use the arrows. Every title automatically fetches HD cover art, banners, and metadata via ScreenScraper and SteamGridDB.',

            hub_eyebrow: 'IN-GAME PANEL · COS HUB',
            hub_title_1: 'Everything at hand,',
            hub_title_2: 'without leaving the game.',
            hub_desc: 'Pull up COS HUB over any game or emulator to adjust volume, brightness, music, notes, web guides, and hardware telemetry.',
            hub_f1_t: 'Now Playing & Live Trophies',
            hub_f1_d: 'Check your active title and RetroAchievements progress without closing your emulator.',
            hub_f2_t: 'Aurora Brightness & Volume Sliders',
            hub_f2_d: 'Adjust brightness, audio, Do Not Disturb, and jot down quick notes right on screen.',
            hub_f3_t: 'BGM Player & Telemetry',
            hub_f3_d: 'Play ambient soundtrack music, inspect gamepad battery, and monitor CPU/battery temps.',

            ra_eyebrow: 'RCHEEVOS ENGINE · RETROACHIEVEMENTS',
            ra_title_1: 'Every achievement tracked',
            ra_title_2: 'in real time.',
            ra_desc: 'Link your RetroAchievements account to track points, unlocked trophies, and completion percentage from both Home and COS HUB.',

            dock_items: [
                { title: 'RSS News', desc: 'Stay up to date with your favorite gaming feeds without leaving the launcher.' },
                { title: 'COS Store', desc: 'Explore official add-ons, UI sound packs, emulators, and ports.' },
                { title: 'Album & Gallery', desc: 'Browse your in-game screenshots and memories in one clean view.' },
                { title: 'Controllers', desc: 'Test gamepad buttons, analog sticks, haptics, and connected battery levels.' },
                { title: 'Trophies', desc: 'Track your RetroAchievements trophies, points, and completion percentage.' },
                { title: 'Console Settings', desc: 'Configure Wi-Fi, Bluetooth, ROM folders, Light/Dark themes, and visuals.' }
            ],

            dl_eyebrow: 'OFFICIAL DOWNLOADS',
            dl_title_1: 'Ready for your',
            dl_title_2: 'Android device',
            dl_desc: 'Verified installation via Google Play plus official companion add-ons with zero ads.',

            dl1_badge: 'OFFICIAL STORE',
            dl1_title: 'COS Launcher',
            dl1_desc: 'Install and stay updated automatically through Google Play Store.',
            dl1_s1: 'Unlimited games',
            dl1_s2: '100% ad-free',
            dl1_s3: 'Up to 2 consoles free',
            dl1_s4: 'Play Protect verified',
            dl1_btn: 'Open Google Play',
            dl1_note: 'Optional $1.50 USD one-time unlock for unlimited consoles. Zero subscriptions.',

            dl2_badge: 'OFFICIAL PLUGIN',
            dl2_title: 'COS Store Complements',
            dl2_desc: 'Expands the built-in store with extra sections for UI sounds, emulators, and ports.',
            dl2_s1: 'Interface sounds & packs',
            dl2_s2: 'Emulator & port shortcuts',
            dl2_s3: 'Automatic setup on install',
            dl2_btn: 'Download APK',

            wp_title: 'Conceptual Live Wallpaper',
            wp_desc: 'Bring the interactive particle engine with 6 visual styles (Gamer, Cosmic, Code, Runes, Kanji) to your Android screen.',
            wp_btn: 'Explore Wallpaper',

            faq_eyebrow: 'FAQ',
            faq_title_1: 'Quick questions,',
            faq_title_2: 'clear answers',
            faq_q1: 'Which Android devices are supported?',
            faq_a1: 'Android 9.0 and higher. Optimized for gaming handhelds (Ayn Odin, Retroid Pocket, Anbernic, Logitech G Cloud), phones, tablets, and Android TV.',
            faq_q2: 'Does it include games or emulators?',
            faq_a2: 'No. COS Launcher is a visual frontend that organizes your own emulators and legally owned games with HD covers and instant launch.',
            faq_q3: 'Is it free or subscription-based?',
            faq_a3: '100% free and ad-free with unlimited games, scraping, overlay features, and up to 2 consoles. A single $1.50 USD one-time unlock enables unlimited consoles.',
            faq_q4: 'How does artwork scraping work?',
            faq_a4: 'Sign in with your ScreenScraper or SteamGridDB credentials inside Settings to automatically fetch HD box art, banners, and game metadata.',
            faq_q5: 'How does RetroAchievements work?',
            faq_a5: 'Link your RetroAchievements account in the app. Powered by rcheevos, your progress syncs automatically and can be checked live inside COS HUB.',

            support_title: 'Independently crafted, ad-free.',
            support_desc: 'COS Launcher is built with care to deliver a lightweight, focused console feel. If you enjoy using it, consider supporting development on Ko-fi.',
            support_kofi: 'Support on Ko-fi',
            support_yt: 'YouTube',

            footer_rights: '© 2026 COS Launcher.',
            footer_dev: 'Developed by',
            hint_switch: 'Switch view',
            hint_zoom: 'Expand'
        }
    };

    let currentLang = localStorage.getItem('cos_lang') === 'en' ? 'en' : 'es';
    let currentScreenIdx = 0;
    let currentDockIdx = 0;

    /* ----------------------------------------------------------------------
       3. Tactile Console SFX
       ---------------------------------------------------------------------- */
    const SFX = (() => {
        let enabled = localStorage.getItem('cos_sfx') !== 'off';
        let click1 = null;
        let click2 = null;

        const initAudio = () => {
            if (!click1) {
                click1 = new Audio('m4a/click_1.m4a');
                click1.volume = 0.28;
            }
            if (!click2) {
                click2 = new Audio('m4a/click_2.m4a');
                click2.volume = 0.25;
            }
        };

        const play = (type = 'tap') => {
            if (!enabled) return;
            initAudio();
            const src = type === 'back' ? click2 : click1;
            if (!src) return;
            try {
                const clone = src.cloneNode(true);
                clone.volume = src.volume;
                clone.play().catch(() => {});
            } catch (_) {}
        };

        const toggle = () => {
            enabled = !enabled;
            localStorage.setItem('cos_sfx', enabled ? 'on' : 'off');
            if (enabled) play('tap');
            return enabled;
        };

        return { play, toggle, isEnabled: () => enabled };
    })();

    /* ----------------------------------------------------------------------
       4. Exact COS Launcher Animated Dot Grid (Port of CosAnimatedDotGrid)
          Diagonal wave top-left (0,0) -> bottom-right (1,1), cubic smoothstep,
          Aurora Celeste (#0EA5E9/#38BDF8) -> Lilac (#7C6CF6/#A78BFA)
       ---------------------------------------------------------------------- */
    const initCosDotGrid = () => {
        const canvas = document.getElementById('cosDotGridCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const lerp = (a, b, t) => a + (b - a) * t;
        const lerpColor = (c1, c2, t) => ({
            r: Math.round(lerp(c1.r, c2.r, t)),
            g: Math.round(lerp(c1.g, c2.g, t)),
            b: Math.round(lerp(c1.b, c2.b, t)),
            a: lerp(c1.a, c2.a, t)
        });

        // Colors directly matching CosPalettes & CosAnimatedDotGrid
        const LIGHT = {
            base: { r: 138, g: 150, b: 168, a: 0.30 },
            sky: { r: 14, g: 165, b: 233, a: 0.65 },
            lilac: { r: 124, g: 108, b: 246, a: 0.62 }
        };
        const DARK = {
            base: { r: 107, g: 119, b: 141, a: 0.24 },
            sky: { r: 56, g: 189, b: 248, a: 0.72 },
            lilac: { r: 167, g: 139, b: 250, a: 0.70 }
        };

        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        window.addEventListener('resize', resize);
        resize();

        const waveDurationMs = 6200;
        const bandWidth = 0.24;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const startTime = performance.now();

        const drawFrame = (now) => {
            ctx.clearRect(0, 0, width, height);

            const isDark = document.body.classList.contains('dark-mode');
            const pal = isDark ? DARK : LIGHT;
            const spacing = width < 768 ? 17 : 20;
            const baseR = 1.15;
            const peakR = 2.05;

            const elapsed = (now - startTime) % waveDurationMs;
            const waveProgress = reducedMotion ? 0.5 : (-0.32 + (elapsed / waveDurationMs) * (1.38 - (-0.32)));

            const startOffsetX = (width % spacing) * 0.5;
            const startOffsetY = (height % spacing) * 0.5;

            for (let y = startOffsetY; y <= height; y += spacing) {
                const yFrac = Math.min(Math.max(y / Math.max(height, 1), 0), 1);
                for (let x = startOffsetX; x <= width; x += spacing) {
                    const xFrac = Math.min(Math.max(x / Math.max(width, 1), 0), 1);
                    const diagonalPos = (xFrac + yFrac) * 0.5;
                    const dist = Math.abs(diagonalPos - waveProgress);

                    let waveIntensity = 0;
                    if (dist < bandWidth) {
                        const t = 1 - dist / bandWidth;
                        waveIntensity = t * t * (3 - 2 * t);
                    }

                    let col = pal.base;
                    if (waveIntensity > 0.005) {
                        const auroraPeak = lerpColor(pal.sky, pal.lilac, diagonalPos);
                        col = lerpColor(pal.base, auroraPeak, waveIntensity);
                    }

                    const radius = baseR + (peakR - baseR) * waveIntensity;
                    ctx.beginPath();
                    ctx.arc(x, y, radius, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${col.r},${col.g},${col.b},${col.a.toFixed(3)})`;
                    ctx.fill();
                }
            }

            if (!reducedMotion) {
                requestAnimationFrame(drawFrame);
            }
        };

        requestAnimationFrame(drawFrame);
    };

    /* ----------------------------------------------------------------------
       5. Three.js 3D Console Logos & Video Game Icons over Dot Grid
       ---------------------------------------------------------------------- */
    const initThreeScene = () => {
        const canvas = document.getElementById('cos3dCanvas');
        if (!canvas || typeof window.THREE === 'undefined') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const THREE = window.THREE;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
        } catch (_) {
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.z = 18;

        const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.45);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xf0f9ff, 1.25);
        keyLight.position.set(10, 12, 16);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xc4b5fd, 0.95);
        rimLight.position.set(-10, -8, 12);
        scene.add(rimLight);

        const makeMat = (hex, opacity = 0.78) => new THREE.MeshPhysicalMaterial({
            color: hex,
            roughness: 0.25,
            metalness: 0.08,
            clearcoat: 0.85,
            clearcoatRoughness: 0.18,
            transparent: true,
            opacity
        });

        const matWhite = makeMat(0xffffff, 0.90);

        const extrudeOpts = (depth = 0.18, bevel = 0.05) => ({
            depth,
            bevelEnabled: true,
            bevelThickness: bevel,
            bevelSize: bevel,
            bevelSegments: 3
        });

        const roundedRectShape = (w, h, r) => {
            const s = new THREE.Shape();
            const hw = w / 2;
            const hh = h / 2;
            const cr = Math.min(r, hw, hh);
            s.moveTo(-hw + cr, -hh);
            s.lineTo(hw - cr, -hh);
            s.quadraticCurveTo(hw, -hh, hw, -hh + cr);
            s.lineTo(hw, hh - cr);
            s.quadraticCurveTo(hw, hh, hw - cr, hh);
            s.lineTo(-hw + cr, hh);
            s.quadraticCurveTo(-hw, hh, -hw, hh - cr);
            s.lineTo(-hw, -hh + cr);
            s.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
            return s;
        };

        // ------------------------------------------------------------------
        // 100% Original, DMCA-Safe 3D Sculptures matching COS Launcher App
        // ------------------------------------------------------------------

        // 1. Official COS "C + Puntito" Monogram Emblem
        const buildCosMonogram = () => {
            const g = new THREE.Group();
            const cRing = new THREE.Mesh(
                new THREE.TorusGeometry(0.46, 0.145, 18, 36, Math.PI * 1.48),
                makeMat(0x0ea5e9, 0.84)
            );
            cRing.rotation.z = Math.PI * 0.26;
            const dot = new THREE.Mesh(
                new THREE.SphereGeometry(0.18, 22, 22),
                makeMat(0x7c6cf6, 0.88)
            );
            dot.position.set(0.46, 0, 0);
            const innerCore = new THREE.Mesh(
                new THREE.SphereGeometry(0.08, 16, 16),
                matWhite
            );
            innerCore.position.set(0.46, 0, 0.12);
            g.add(cRing, dot, innerCore);
            return g;
        };

        // 2. COS Minimalist Generic Handheld Capsule (CosHandheldGlyph 3D)
        const buildCosHandheldCapsule = () => {
            const g = new THREE.Group();
            const bodyGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.24, 0.66, 0.30), extrudeOpts(0.16, 0.04));
            bodyGeo.center();
            const body = new THREE.Mesh(bodyGeo, matWhite);

            const screenGeo = new THREE.ExtrudeGeometry(roundedRectShape(0.62, 0.44, 0.07), extrudeOpts(0.04, 0.01));
            screenGeo.center();
            const screen = new THREE.Mesh(screenGeo, makeMat(0x38bdf8, 0.88));
            screen.position.set(0, 0, 0.11);

            const padGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.06, 16);
            padGeo.rotateX(Math.PI / 2);
            const leftDot = new THREE.Mesh(padGeo, makeMat(0x94a3b8, 0.88));
            leftDot.position.set(-0.44, 0, 0.11);

            const btnGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.06, 16);
            btnGeo.rotateX(Math.PI / 2);
            const btnTop = new THREE.Mesh(btnGeo, makeMat(0x0ea5e9, 0.90));
            btnTop.position.set(0.44, 0.09, 0.11);
            const btnBot = new THREE.Mesh(btnGeo, makeMat(0x7c6cf6, 0.90));
            btnBot.position.set(0.44, -0.09, 0.11);

            g.add(body, screen, leftDot, btnTop, btnBot);
            return g;
        };

        // 3. COS Ceramic Squircle App Tile
        const buildCosStickerTile = (hex = 0x0ea5e9) => {
            const g = new THREE.Group();
            const frameGeo = new THREE.ExtrudeGeometry(roundedRectShape(0.92, 0.92, 0.24), extrudeOpts(0.14, 0.04));
            frameGeo.center();
            const frame = new THREE.Mesh(frameGeo, matWhite);

            const coreGeo = new THREE.ExtrudeGeometry(roundedRectShape(0.66, 0.66, 0.17), extrudeOpts(0.06, 0.02));
            coreGeo.center();
            const core = new THREE.Mesh(coreGeo, makeMat(hex, 0.84));
            core.position.z = 0.08;

            g.add(frame, core);
            return g;
        };

        // 4. Generic Minimalist COS Gamepad Silhouette (CosIconId.GAMEPAD)
        const buildCosGamepadPill = () => {
            const g = new THREE.Group();
            const bodyGeo = new THREE.ExtrudeGeometry(roundedRectShape(1.12, 0.62, 0.28), extrudeOpts(0.16, 0.04));
            bodyGeo.center();
            const body = new THREE.Mesh(bodyGeo, makeMat(0x10b981, 0.78));

            const dpadV = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.06), matWhite);
            const dpadH = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.06), matWhite);
            dpadV.position.set(-0.28, 0, 0.11);
            dpadH.position.set(-0.28, 0, 0.11);

            const btnGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.06, 14);
            btnGeo.rotateX(Math.PI / 2);
            const b1 = new THREE.Mesh(btnGeo, matWhite);
            b1.position.set(0.24, -0.09, 0.11);
            const b2 = new THREE.Mesh(btnGeo, matWhite);
            b2.position.set(0.35, 0.03, 0.11);

            g.add(body, dpadV, dpadH, b1, b2);
            return g;
        };

        // 5. COS Trophy Chalice (Option 1 Amber Silhouette)
        const buildCosTrophyChalice = () => {
            const g = new THREE.Group();
            const matGold = makeMat(0xf59e0b, 0.84);
            const cupGeo = new THREE.CylinderGeometry(0.36, 0.18, 0.44, 24);
            const cup = new THREE.Mesh(cupGeo, matGold);
            cup.position.y = 0.16;

            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.24, 16), matGold);
            stem.position.y = -0.16;

            const baseGeo = new THREE.ExtrudeGeometry(roundedRectShape(0.48, 0.16, 0.06), extrudeOpts(0.24, 0.03));
            baseGeo.center();
            baseGeo.rotateX(Math.PI / 2);
            const base = new THREE.Mesh(baseGeo, matGold);
            base.position.y = -0.32;

            const handleL = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 10, 20), matGold);
            handleL.position.set(-0.32, 0.18, 0);
            const handleR = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 10, 20), matGold);
            handleR.position.set(0.32, 0.18, 0);

            g.add(cup, stem, base, handleL, handleR);
            return g;
        };

        // 6. COS Scraper 4-Point Aurora Spark
        const buildCosSparkDiamond = (hex = 0xa78bfa) => {
            const s = new THREE.Shape();
            s.moveTo(0, 0.56);
            s.quadraticCurveTo(0.08, 0.08, 0.56, 0);
            s.quadraticCurveTo(0.08, -0.08, 0, -0.56);
            s.quadraticCurveTo(-0.08, -0.08, -0.56, 0);
            s.quadraticCurveTo(-0.08, 0.08, 0, 0.56);
            const geo = new THREE.ExtrudeGeometry(s, extrudeOpts(0.14, 0.04));
            geo.center();
            return new THREE.Mesh(geo, makeMat(hex, 0.82));
        };

        // 7. COS Play Button Squircle (CosIconId.PLAY)
        const buildCosPlayCapsule = () => {
            const g = new THREE.Group();
            const badgeGeo = new THREE.ExtrudeGeometry(roundedRectShape(0.88, 0.88, 0.26), extrudeOpts(0.16, 0.04));
            badgeGeo.center();
            const badge = new THREE.Mesh(badgeGeo, makeMat(0x38bdf8, 0.82));

            const tri = new THREE.Shape();
            tri.moveTo(-0.14, -0.22);
            tri.lineTo(0.24, 0);
            tri.lineTo(-0.14, 0.22);
            tri.closePath();
            const triGeo = new THREE.ExtrudeGeometry(tri, extrudeOpts(0.06, 0.02));
            triGeo.center();
            const triMesh = new THREE.Mesh(triGeo, matWhite);
            triMesh.position.set(0.03, 0, 0.11);

            g.add(badge, triMesh);
            return g;
        };

        // 8. COS Music Eighth-Note (CosIconId.MUSIC)
        const buildCosMusicNote = () => {
            const g = new THREE.Group();
            const matLilac = makeMat(0x7c6cf6, 0.84);
            const head = new THREE.Mesh(new THREE.SphereGeometry(0.20, 20, 20), matLilac);
            head.scale.set(1.2, 0.9, 0.7);
            head.position.set(-0.12, -0.26, 0);

            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.64, 14), matLilac);
            stem.position.set(0.04, 0.06, 0);

            const flagGeo = new THREE.ExtrudeGeometry(roundedRectShape(0.32, 0.14, 0.06), extrudeOpts(0.08, 0.02));
            flagGeo.center();
            const flag = new THREE.Mesh(flagGeo, matLilac);
            flag.rotation.z = -0.35;
            flag.position.set(0.18, 0.30, 0);

            g.add(head, stem, flag);
            return g;
        };

        // 9. COS Orbital Aurora Ring + Orb
        const buildCosAuroraRing = (hex = 0x38bdf8) => {
            const g = new THREE.Group();
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.09, 16, 36), makeMat(hex, 0.80));
            const orb = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 20), matWhite);
            g.add(ring, orb);
            return g;
        };

        const group = new THREE.Group();
        scene.add(group);

        const getBoundsAtZ = (zPos) => {
            const dist = camera.position.z - zPos;
            const vFov = (camera.fov * Math.PI) / 180;
            const halfH = Math.tan(vFov / 2) * dist;
            const halfW = halfH * camera.aspect;
            return { halfW, halfH };
        };

        // 12 DMCA-safe, COS Launcher brand-consistent 3D icons floating smoothly across full viewport
        const specs = [
            { obj: buildCosMonogram(), nx: -0.78, ny: 0.72, z: -1.2, scale: 0.78, vx: 0.44, vy: -0.26 },
            { obj: buildCosHandheldCapsule(), nx: 0.78, ny: 0.66, z: -1.4, scale: 0.74, vx: -0.40, vy: -0.30 },
            { obj: buildCosGamepadPill(), nx: -0.74, ny: -0.58, z: -1.1, scale: 0.72, vx: 0.42, vy: 0.28 },
            { obj: buildCosTrophyChalice(), nx: 0.74, ny: -0.60, z: -1.4, scale: 0.74, vx: -0.42, vy: 0.28 },
            { obj: buildCosStickerTile(0x0ea5e9), nx: -0.38, ny: 0.34, z: -2.4, scale: 0.64, vx: 0.48, vy: 0.22 },
            { obj: buildCosStickerTile(0x7c6cf6), nx: 0.40, ny: 0.28, z: -2.2, scale: 0.64, vx: -0.46, vy: -0.30 },
            { obj: buildCosPlayCapsule(), nx: -0.36, ny: -0.28, z: -2.0, scale: 0.64, vx: -0.36, vy: 0.38 },
            { obj: buildCosMusicNote(), nx: 0.36, ny: -0.34, z: -2.0, scale: 0.68, vx: 0.44, vy: 0.32 },
            { obj: buildCosSparkDiamond(0xa78bfa), nx: -0.84, ny: 0.06, z: -1.6, scale: 0.74, vx: 0.40, vy: 0.36 },
            { obj: buildCosSparkDiamond(0x38bdf8), nx: 0.84, ny: -0.06, z: -1.6, scale: 0.72, vx: -0.40, vy: -0.34 },
            { obj: buildCosAuroraRing(0x38bdf8), nx: 0.02, ny: 0.78, z: -1.8, scale: 0.68, vx: 0.38, vy: -0.26 },
            { obj: buildCosAuroraRing(0x7c6cf6), nx: -0.06, ny: -0.78, z: -1.8, scale: 0.68, vx: 0.44, vy: 0.28 }
        ];

        const meshes = specs.map((s, idx) => {
            const o = s.obj;
            const b = getBoundsAtZ(s.z);
            const px = s.nx * b.halfW;
            const py = s.ny * b.halfH;
            o.position.set(px, py, s.z);
            o.scale.setScalar(s.scale);
            o.rotation.set(idx * 0.45, idx * 0.75, idx * 0.3);
            o.userData = {
                z: s.z,
                vx: s.vx,
                vy: s.vy,
                rotX: 0.25 + (idx % 3) * 0.12,
                rotY: 0.40 + (idx % 4) * 0.14,
                rotZ: 0.12 + (idx % 2) * 0.10
            };
            group.add(o);
            return o;
        });

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);
            const dt = Math.min(clock.getDelta(), 0.05);

            for (let i = 0; i < meshes.length; i++) {
                const m = meshes[i];
                const d = m.userData;
                const b = getBoundsAtZ(d.z);
                const pad = 1.1;

                m.position.x += d.vx * dt;
                m.position.y += d.vy * dt;

                // Seamless screen wrapping across the full viewport
                if (m.position.x > b.halfW + pad) m.position.x = -b.halfW - pad;
                if (m.position.x < -b.halfW - pad) m.position.x = b.halfW + pad;
                if (m.position.y > b.halfH + pad) m.position.y = -b.halfH - pad;
                if (m.position.y < -b.halfH - pad) m.position.y = b.halfH + pad;

                m.rotation.x += d.rotX * dt;
                m.rotation.y += d.rotY * dt;
                m.rotation.z += d.rotZ * dt;
            }
            renderer.render(scene, camera);
        };
        animate();
    };

    /* ----------------------------------------------------------------------
       6. 3D Handheld Console Showcase
       ---------------------------------------------------------------------- */
    const initHandheld3D = () => {
        const stage = document.getElementById('consoleStage');
        const wrapper = document.getElementById('handheld3D');
        const glare = document.getElementById('screenGlare');
        const segBtns = Array.from(document.querySelectorAll('.seg-btn'));
        const segIndicator = document.getElementById('segIndicator');
        const slides = Array.from(document.querySelectorAll('.screen-slide'));
        const lbBtn = document.getElementById('btnLB');
        const rbBtn = document.getElementById('btnRB');
        const bezel = document.getElementById('handheldScreenBezel');

        if (!stage || !wrapper) return;

        let targetRX = 5;
        let targetRY = -5;
        let curRX = 5;
        let curRY = -5;
        let flipImpulseY = 0;

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            stage.addEventListener('pointermove', (e) => {
                const rect = stage.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                targetRY = nx * 18;
                targetRX = -ny * 13;

                if (glare) {
                    glare.style.setProperty('--glare-x', `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
                    glare.style.setProperty('--glare-y', `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
                }
            });

            stage.addEventListener('pointerleave', () => {
                targetRX = 5;
                targetRY = -5;
                if (glare) {
                    glare.style.setProperty('--glare-x', '30%');
                    glare.style.setProperty('--glare-y', '20%');
                }
            });

            const tickTilt = () => {
                flipImpulseY *= 0.88;
                curRX += (targetRX - curRX) * 0.09;
                curRY += (targetRY + flipImpulseY - curRY) * 0.09;
                wrapper.style.transform = `rotateX(${curRX.toFixed(2)}deg) rotateY(${curRY.toFixed(2)}deg)`;
                requestAnimationFrame(tickTilt);
            };
            tickTilt();
        }

        const positionIndicator = (activeBtn) => {
            if (!segIndicator || !activeBtn) return;
            segIndicator.style.width = `${activeBtn.offsetWidth}px`;
            segIndicator.style.transform = `translateX(${activeBtn.offsetLeft - 5}px)`;
        };

        const updateScreenText = (idx) => {
            const data = I18N[currentLang].screens[idx];
            if (!data) return;
            const captionEl = document.getElementById('consoleCaption');
            const chipLeft = document.getElementById('chipLeftText');
            const chipRight = document.getElementById('chipRightText');
            if (captionEl) captionEl.textContent = data.caption;
            if (chipLeft) chipLeft.textContent = data.chipLeft;
            if (chipRight) chipRight.textContent = data.chipRight;
        };

        const selectScreen = (idx, dir = 1, playSound = true) => {
            const count = slides.length;
            currentScreenIdx = ((idx % count) + count) % count;

            slides.forEach((s, i) => s.classList.toggle('active', i === currentScreenIdx));
            segBtns.forEach((btn, i) => {
                const isActive = i === currentScreenIdx;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', String(isActive));
                if (isActive) positionIndicator(btn);
            });

            updateScreenText(currentScreenIdx);
            flipImpulseY = dir * 11;
            if (playSound) SFX.play('tap');
        };

        segBtns.forEach((btn, i) => {
            btn.addEventListener('click', () => selectScreen(i, i >= currentScreenIdx ? 1 : -1, true));
        });
        if (lbBtn) lbBtn.addEventListener('click', () => selectScreen(currentScreenIdx - 1, -1, true));
        if (rbBtn) rbBtn.addEventListener('click', () => selectScreen(currentScreenIdx + 1, 1, true));

        document.addEventListener('keydown', (e) => {
            const lb = document.getElementById('lightboxBackdrop');
            if (lb && lb.classList.contains('open')) return;
            if (e.key === 'ArrowRight') selectScreen(currentScreenIdx + 1, 1, true);
            if (e.key === 'ArrowLeft') selectScreen(currentScreenIdx - 1, -1, true);
        });

        requestAnimationFrame(() => positionIndicator(segBtns[0]));
        window.addEventListener('resize', () => positionIndicator(segBtns[currentScreenIdx]));

        window.__updateConsoleScreenLang = () => {
            updateScreenText(currentScreenIdx);
            requestAnimationFrame(() => positionIndicator(segBtns[currentScreenIdx]));
        };

        if (bezel) {
            bezel.addEventListener('click', () => {
                const activeSlide = slides[currentScreenIdx];
                if (activeSlide) openLightbox(activeSlide.getAttribute('src'), activeSlide.getAttribute('alt'));
            });
        }
    };

    /* ----------------------------------------------------------------------
       7. Interactive 3D Coverflow Carousel (Library + Scraper HUD)
       ---------------------------------------------------------------------- */
    const init3DCoverflow = () => {
        const tiles = Array.from(document.querySelectorAll('.coverflow-tile'));
        const prevBtn = document.getElementById('cfPrevBtn');
        const nextBtn = document.getElementById('cfNextBtn');
        const titleEl = document.getElementById('cfActiveTitle');
        const consoleEl = document.getElementById('cfConsoleMeta');
        const scraperEl = document.getElementById('cfScraperMeta');
        const hlbEl = document.getElementById('cfHlbMeta');

        if (!tiles.length) return;
        let activeIdx = 2;

        const layoutCoverflow = () => {
            const n = tiles.length;
            const isMobile = window.innerWidth < 760;
            const spacing = isMobile ? 128 : 178;

            tiles.forEach((tile, i) => {
                let offset = i - activeIdx;
                if (offset > n / 2) offset -= n;
                if (offset < -n / 2) offset += n;

                const abs = Math.abs(offset);
                const tx = offset * spacing;
                const tz = -abs * 115;
                const ry = offset * -24;
                const sc = Math.max(0.68, 1 - abs * 0.13);
                const op = abs > 2 ? 0 : Math.max(0.45, 1 - abs * 0.22);

                tile.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${sc})`;
                tile.style.opacity = String(op);
                tile.style.zIndex = String(20 - abs);
                tile.style.pointerEvents = abs > 2 ? 'none' : 'auto';
                tile.classList.toggle('active', offset === 0);
            });

            const cur = tiles[activeIdx];
            if (cur) {
                if (titleEl) titleEl.textContent = cur.getAttribute('data-title') || '';
                if (consoleEl) consoleEl.textContent = cur.getAttribute('data-console') || '';
                if (scraperEl) scraperEl.textContent = cur.getAttribute('data-scraper') || '';
                if (hlbEl) hlbEl.textContent = cur.getAttribute('data-hlb') || '';
            }
        };

        const goTo = (idx, playSound = true) => {
            const n = tiles.length;
            activeIdx = ((idx % n) + n) % n;
            layoutCoverflow();
            if (playSound) SFX.play('tap');
        };

        tiles.forEach((tile, i) => tile.addEventListener('click', () => goTo(i, true)));
        if (prevBtn) prevBtn.addEventListener('click', () => goTo(activeIdx - 1, true));
        if (nextBtn) nextBtn.addEventListener('click', () => goTo(activeIdx + 1, true));
        window.addEventListener('resize', layoutCoverflow);
        layoutCoverflow();
    };

    /* ----------------------------------------------------------------------
       8. Interactive 3D Layered COS HUB Simulator (with Real Audio BGM)
       ---------------------------------------------------------------------- */
    const initCosHub3D = () => {
        const win = document.getElementById('hub3DWindow');
        const tabBtns = Array.from(document.querySelectorAll('.hub-tab-btn'));
        const panels = Array.from(document.querySelectorAll('.hub-panel'));
        const featureLines = Array.from(document.querySelectorAll('.hub-feature-line'));

        if (!win) return;

        // Subtle 3D tilt on COS HUB window
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            win.addEventListener('pointermove', (e) => {
                const r = win.getBoundingClientRect();
                const rx = -(((e.clientY - r.top) / r.height) - 0.5) * 8;
                const ry = (((e.clientX - r.left) / r.width) - 0.5) * 10;
                win.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
            });
            win.addEventListener('pointerleave', () => {
                win.style.transform = 'rotateX(0deg) rotateY(0deg)';
            });
        }

        const selectTab = (tabId, playSound = true) => {
            tabBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-hub-tab') === tabId));
            panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-hub-panel') === tabId));
            featureLines.forEach((f) => f.classList.toggle('active', f.getAttribute('data-hub-jump') === tabId));
            if (playSound) SFX.play('tap');
        };

        tabBtns.forEach((btn) => {
            btn.addEventListener('click', () => selectTab(btn.getAttribute('data-hub-tab'), true));
        });
        featureLines.forEach((line) => {
            line.addEventListener('click', () => selectTab(line.getAttribute('data-hub-jump'), true));
        });

        // Interactive Aurora Sliders (Brightness & Volume)
        const bindSlider = (inputId, valId) => {
            const slider = document.getElementById(inputId);
            const valLabel = document.getElementById(valId);
            if (!slider) return;
            const sync = () => {
                slider.style.setProperty('--val', `${slider.value}%`);
                if (valLabel) valLabel.textContent = `${slider.value}%`;
            };
            slider.addEventListener('input', sync);
            sync();
        };
        bindSlider('hubVolRange', 'hubVolText');
        bindSlider('hubBrightRange', 'hubBrightText');

        // Interactive Do Not Disturb Aurora Switch
        const dndBtn = document.getElementById('hubDndBtn');
        const dndSwitch = document.getElementById('hubDndSwitch');
        if (dndBtn && dndSwitch) {
            dndBtn.addEventListener('click', () => {
                const isOn = dndSwitch.classList.toggle('on');
                dndBtn.setAttribute('aria-pressed', String(isOn));
                SFX.play(isOn ? 'tap' : 'back');
            });
        }

        // Interactive BGM Player using real m4a soundtrack
        const bgmAudio = document.getElementById('hubBgmAudio');
        const playBtn = document.getElementById('hubMusicPlayBtn');
        const playIcon = document.getElementById('hubMusicIcon');
        const seekRange = document.getElementById('hubMusicSeek');
        const timeLabel = document.getElementById('hubMusicTime');

        if (bgmAudio && playBtn) {
            const fmt = (s) => {
                if (!isFinite(s)) return '00:00';
                const m = Math.floor(s / 60);
                const sec = Math.floor(s % 60);
                return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
            };

            playBtn.addEventListener('click', () => {
                if (bgmAudio.paused) {
                    bgmAudio.volume = 0.35;
                    bgmAudio.play().catch(() => {});
                    if (playIcon) playIcon.className = 'fa-solid fa-pause';
                } else {
                    bgmAudio.pause();
                    if (playIcon) playIcon.className = 'fa-solid fa-play';
                }
            });

            bgmAudio.addEventListener('timeupdate', () => {
                if (!bgmAudio.duration) return;
                const pct = (bgmAudio.currentTime / bgmAudio.duration) * 100;
                if (seekRange) {
                    seekRange.value = String(pct);
                    seekRange.style.setProperty('--val', `${pct.toFixed(1)}%`);
                }
                if (timeLabel) timeLabel.textContent = `${fmt(bgmAudio.currentTime)} / ${fmt(bgmAudio.duration)}`;
            });

            if (seekRange) {
                seekRange.addEventListener('input', () => {
                    if (!bgmAudio.duration) return;
                    bgmAudio.currentTime = (Number(seekRange.value) / 100) * bgmAudio.duration;
                });
            }
        }
    };

    /* ----------------------------------------------------------------------
       9. 3D RetroAchievements Trophy Stage
       ---------------------------------------------------------------------- */
    const initAchievementsStage = () => {
        const badges = Array.from(document.querySelectorAll('.ra-badge-tile'));
        const inspector = document.getElementById('raInspectorPill');
        if (!badges.length || !inspector) return;

        badges.forEach((tile) => {
            const activate = (playSound) => {
                badges.forEach((b) => b.classList.remove('active'));
                tile.classList.add('active');
                const title = tile.getAttribute('data-ra-title') || '';
                const desc = tile.getAttribute('data-ra-desc') || '';
                const pts = tile.getAttribute('data-ra-pts') || '';
                inspector.textContent = `${title} · ${pts} — ${desc}`;
                if (playSound) SFX.play('tap');
            };
            tile.addEventListener('click', () => activate(true));
            tile.addEventListener('mouseenter', () => activate(false));
        });
    };

    /* ----------------------------------------------------------------------
       10. Persistent COS Bottom Dock Navigation + Multi-View Switcher
       ---------------------------------------------------------------------- */
    const initDockNavigation = () => {
        const dockTabs = Array.from(document.querySelectorAll('.cos-dock-tab[data-dock-target]'));
        const viewPanels = Array.from(document.querySelectorAll('.cos-view-panel[data-view-panel]'));
        const tooltip = document.getElementById('cosDockTooltip');
        const activeTabBadgeText = document.getElementById('navActiveTabText');
        const brandHomeBtn = document.getElementById('brandHomeBtn');
        const jumpBtns = Array.from(document.querySelectorAll('[data-jump-view]'));
        if (!dockTabs.length || !viewPanels.length) return;

        let activeView = 'home';

        const getTabLabel = (tab) => {
            if (!tab) return '';
            return currentLang === 'en'
                ? (tab.getAttribute('data-label-en') || '')
                : (tab.getAttribute('data-label-es') || '');
        };

        const switchView = (targetId, playSound = true) => {
            activeView = targetId;
            let activeLabel = '';

            dockTabs.forEach((tab) => {
                const isTarget = tab.getAttribute('data-dock-target') === targetId;
                tab.classList.toggle('active', isTarget);
                tab.setAttribute('aria-selected', String(isTarget));
                if (isTarget) activeLabel = getTabLabel(tab);
            });

            viewPanels.forEach((panel) => {
                const isTarget = panel.getAttribute('data-view-panel') === targetId;
                panel.classList.toggle('active', isTarget);
                panel.setAttribute('aria-hidden', String(!isTarget));
            });

            if (activeTabBadgeText && activeLabel) {
                activeTabBadgeText.textContent = activeLabel;
            }
            if (tooltip && activeLabel) {
                tooltip.textContent = activeLabel;
            }

            if (playSound) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                SFX.play(targetId === 'home' ? 'back' : 'tap');
            }
        };

        dockTabs.forEach((tab) => {
            const targetId = tab.getAttribute('data-dock-target');
            tab.addEventListener('click', () => switchView(targetId, true));
            tab.addEventListener('mouseenter', () => {
                if (!tooltip) return;
                tooltip.textContent = getTabLabel(tab);
                tooltip.classList.add('visible');
            });
            tab.addEventListener('mouseleave', () => {
                if (!tooltip) return;
                const activeTab = dockTabs.find((t) => t.classList.contains('active'));
                tooltip.textContent = getTabLabel(activeTab);
                tooltip.classList.remove('visible');
            });
        });

        if (brandHomeBtn) {
            brandHomeBtn.addEventListener('click', () => switchView('home', true));
        }

        jumpBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const dest = btn.getAttribute('data-jump-view');
                if (dest) switchView(dest, true);
            });
        });

        window.__updateDockLang = () => {
            const activeTab = dockTabs.find((t) => t.getAttribute('data-dock-target') === activeView);
            const lbl = getTabLabel(activeTab);
            if (activeTabBadgeText && lbl) activeTabBadgeText.textContent = lbl;
            if (tooltip && lbl) tooltip.textContent = lbl;
        };

        const urlParams = new URLSearchParams(window.location.search);
        const requestedView = urlParams.get('view');
        const initialView = requestedView && dockTabs.some((t) => t.getAttribute('data-dock-target') === requestedView)
            ? requestedView
            : 'home';
        switchView(initialView, false);
        if (initialView === 'home' && window.location.hash) {
            const hashEl = document.querySelector(window.location.hash);
            if (hashEl) {
                requestAnimationFrame(() => hashEl.scrollIntoView({ behavior: 'auto' }));
            }
        }
    };

    /* ----------------------------------------------------------------------
       10b. Interactive 2D Charts (Column Bar Chart + Donut Multi-Ring)
       ---------------------------------------------------------------------- */
    const init2DAnalytics = () => {
        const colGrid = document.getElementById('colChartGrid');
        const colTooltip = document.getElementById('colChartTooltip');
        const colTotal = document.getElementById('colChartTotal');
        const colAvg = document.getElementById('colChartAvg');
        const colTabs = Array.from(document.querySelectorAll('.win-pill-tab[data-chart-mode]'));

        const CHART_DATASETS = {
            week: {
                total: 'Total: 21.4 h',
                avg: 'Media: 3.1 h / día',
                bars: [
                    { lbl: 'Lun', pct: 46, tip: 'Lunes · 2.2 h activas' },
                    { lbl: 'Mar', pct: 64, tip: 'Martes · 3.1 h activas' },
                    { lbl: 'Mié', pct: 54, tip: 'Miércoles · 2.6 h activas' },
                    { lbl: 'Jue', pct: 76, tip: 'Jueves · 3.7 h activas' },
                    { lbl: 'Vie', pct: 96, tip: 'Viernes · 4.8 h activas' },
                    { lbl: 'Sáb', pct: 72, tip: 'Sábado · 3.4 h activas' },
                    { lbl: 'Dom', pct: 36, tip: 'Domingo · 1.6 h activas' }
                ]
            },
            consoles: {
                total: 'Total: 148 juegos',
                avg: '7 sistemas activos',
                bars: [
                    { lbl: 'AND', pct: 84, tip: 'Android Nativo · 38 títulos' },
                    { lbl: 'GBA', pct: 92, tip: 'Portátil 32-Bit · 44 títulos' },
                    { lbl: 'PSX', pct: 68, tip: 'Retro 3D · 24 títulos' },
                    { lbl: 'SNES', pct: 54, tip: '16-Bit · 18 títulos' },
                    { lbl: 'PSP', pct: 48, tip: 'Panorámica · 12 títulos' },
                    { lbl: 'NDS', pct: 36, tip: 'Doble Pantalla · 8 títulos' },
                    { lbl: 'IND', pct: 28, tip: 'Ports Indie · 4 títulos' }
                ]
            },
            trophies: {
                total: 'Total: 1,240 pts',
                avg: '34 / 50 trofeos',
                bars: [
                    { lbl: 'S1', pct: 32, tip: 'Semana 1 · 120 pts' },
                    { lbl: 'S2', pct: 52, tip: 'Semana 2 · 195 pts' },
                    { lbl: 'S3', pct: 44, tip: 'Semana 3 · 160 pts' },
                    { lbl: 'S4', pct: 78, tip: 'Semana 4 · 260 pts' },
                    { lbl: 'S5', pct: 66, tip: 'Semana 5 · 215 pts' },
                    { lbl: 'S6', pct: 92, tip: 'Semana 6 · 290 pts' },
                    { lbl: 'HOY', pct: 58, tip: 'Sesión actual · +95 pts' }
                ]
            }
        };

        const renderColumns = (modeKey) => {
            if (!colGrid) return;
            const data = CHART_DATASETS[modeKey] || CHART_DATASETS.week;
            if (colTotal) colTotal.textContent = data.total;
            if (colAvg) colAvg.textContent = data.avg;

            colGrid.innerHTML = '';
            data.bars.forEach((b, idx) => {
                const item = document.createElement('div');
                item.className = 'col-bar-item' + (idx === 4 ? ' active' : '');
                item.innerHTML = `
                    <div class="col-bar-track">
                        <div class="col-bar-fill" style="--bar-h: ${b.pct}%;"></div>
                    </div>
                    <span class="col-bar-lbl">${b.lbl}</span>
                `;
                const activate = (playSound) => {
                    colGrid.querySelectorAll('.col-bar-item').forEach((el) => el.classList.remove('active'));
                    item.classList.add('active');
                    if (colTooltip) colTooltip.textContent = b.tip;
                    if (playSound) SFX.play('tap');
                };
                item.addEventListener('mouseenter', () => activate(false));
                item.addEventListener('click', () => activate(true));
                colGrid.appendChild(item);
            });
            const defBar = data.bars[4] || data.bars[0];
            if (colTooltip && defBar) colTooltip.textContent = defBar.tip;
        };

        colTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                colTabs.forEach((t) => t.classList.remove('active'));
                tab.classList.add('active');
                renderColumns(tab.getAttribute('data-chart-mode'));
                SFX.play('tap');
            });
        });
        renderColumns('week');

        // Donut Diagram Highlighting
        const arcs = Array.from(document.querySelectorAll('.donut-arc[data-seg]'));
        const legends = Array.from(document.querySelectorAll('.donut-legend-row[data-seg]'));
        const centerVal = document.getElementById('donutCenterVal');
        const centerLbl = document.getElementById('donutCenterLbl');

        const highlightSeg = (segId, playSound) => {
            arcs.forEach((a) => a.classList.toggle('active', a.getAttribute('data-seg') === segId));
            legends.forEach((l) => {
                const match = l.getAttribute('data-seg') === segId;
                l.classList.toggle('active', match);
                if (match) {
                    if (centerVal) centerVal.textContent = l.getAttribute('data-pct') || '';
                    if (centerLbl) centerLbl.textContent = l.getAttribute('data-lbl') || '';
                }
            });
            if (playSound) SFX.play('tap');
        };

        legends.forEach((row) => {
            const segId = row.getAttribute('data-seg');
            row.addEventListener('click', () => highlightSeg(segId, true));
            row.addEventListener('mouseenter', () => highlightSeg(segId, false));
        });
        arcs.forEach((arc) => {
            const segId = arc.getAttribute('data-seg');
            arc.addEventListener('click', () => highlightSeg(segId, true));
            arc.addEventListener('mouseenter', () => highlightSeg(segId, false));
        });
    };

    /* ----------------------------------------------------------------------
       10c. Interactive Dock Tab Controls (News Filters, Gallery, Gamepad, Settings)
       ---------------------------------------------------------------------- */
    const initDockViewsInteractive = () => {
        // News category filters
        const newsFilterBtns = Array.from(document.querySelectorAll('[data-news-cat]'));
        const newsItems = Array.from(document.querySelectorAll('[data-news-item]'));
        newsFilterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-news-cat');
                newsFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
                newsItems.forEach((card) => {
                    const show = cat === 'all' || card.getAttribute('data-news-item') === cat;
                    card.style.display = show ? '' : 'none';
                });
                SFX.play('tap');
            });
        });

        // Gallery & Settings screenshot lightbox buttons
        document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
            btn.addEventListener('click', () => {
                openLightbox(btn.getAttribute('data-lightbox-src'), btn.getAttribute('data-lightbox-alt'));
            });
        });

        // Gamepad Interactive Tactile Board + 2D Stick Radar
        const lastChip = document.getElementById('gpLastInputChip');
        document.querySelectorAll('[data-gp-key]').forEach((btn) => {
            btn.addEventListener('click', () => {
                if (lastChip) lastChip.textContent = btn.getAttribute('data-gp-key') || 'Pressed';
                btn.classList.add('pressed');
                setTimeout(() => btn.classList.remove('pressed'), 180);
                SFX.play('tap');
            });
        });

        const radarArea = document.getElementById('stickRadarArea');
        const radarPuck = document.getElementById('stickRadarPuck');
        const stickCoords = document.getElementById('gpStickCoords');
        if (radarArea && radarPuck) {
            const movePuck = (nx, ny) => {
                const mag = Math.hypot(nx, ny);
                const cx = mag > 1 ? nx / mag : nx;
                const cy = mag > 1 ? ny / mag : ny;
                const maxPx = 62;
                radarPuck.style.transform = `translate(calc(-50% + ${(cx * maxPx).toFixed(1)}px), calc(-50% + ${(cy * maxPx).toFixed(1)}px))`;
                if (stickCoords) stickCoords.textContent = `X: ${cx.toFixed(2)} · Y: ${(-cy).toFixed(2)}`;
            };
            radarArea.addEventListener('pointermove', (e) => {
                const r = radarArea.getBoundingClientRect();
                const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
                const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
                movePuck(nx, ny);
            });
            radarArea.addEventListener('pointerleave', () => movePuck(0, 0));
        }

        // Settings Dock Live Sync
        const settingsDarkSwitch = document.getElementById('settingsDarkSwitch');
        const settingsSfxSwitch = document.getElementById('settingsSfxSwitch');
        const settingsLangBtn = document.getElementById('settingsLangBtn');
        const topThemeBtn = document.getElementById('themeToggleBtn');
        const topSfxBtn = document.getElementById('sfxToggle');
        const topLangBtn = document.getElementById('langToggle');

        window.__syncSettingsSwitches = () => {
            if (settingsDarkSwitch) {
                settingsDarkSwitch.classList.toggle('on', document.body.classList.contains('dark-mode'));
            }
            if (settingsSfxSwitch) {
                settingsSfxSwitch.classList.toggle('on', SFX.isEnabled());
            }
        };

        if (settingsDarkSwitch && topThemeBtn) {
            settingsDarkSwitch.addEventListener('click', () => topThemeBtn.click());
        }
        if (settingsSfxSwitch && topSfxBtn) {
            settingsSfxSwitch.addEventListener('click', () => topSfxBtn.click());
        }
        if (settingsLangBtn && topLangBtn) {
            settingsLangBtn.addEventListener('click', () => topLangBtn.click());
        }
    };

    /* ----------------------------------------------------------------------
       11. FAQ Accordion, Tilt Cards, Lightbox & Language/Theme Controls
       ---------------------------------------------------------------------- */
    const initTiltCards = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        document.querySelectorAll('.tilt-card').forEach((card) => {
            card.addEventListener('pointermove', (e) => {
                const r = card.getBoundingClientRect();
                const rx = -(((e.clientY - r.top) / r.height) - 0.5) * 7;
                const ry = (((e.clientX - r.left) / r.width) - 0.5) * 7;
                card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener('pointerleave', () => {
                card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
            });
        });
    };

    const initFAQ = () => {
        const rows = Array.from(document.querySelectorAll('.faq-row'));
        rows.forEach((row) => {
            const trigger = row.querySelector('.faq-trigger');
            if (!trigger) return;
            trigger.addEventListener('click', () => {
                const willOpen = !row.classList.contains('open');
                rows.forEach((r) => {
                    r.classList.remove('open');
                    const t = r.querySelector('.faq-trigger');
                    if (t) t.setAttribute('aria-expanded', 'false');
                });
                if (willOpen) {
                    row.classList.add('open');
                    trigger.setAttribute('aria-expanded', 'true');
                }
                SFX.play(willOpen ? 'tap' : 'back');
            });
        });
    };

    const openLightbox = (src, alt) => {
        const backdrop = document.getElementById('lightboxBackdrop');
        const img = document.getElementById('lightboxImg');
        if (!backdrop || !img) return;
        img.src = src;
        img.alt = alt || 'COS Launcher';
        backdrop.classList.add('open');
        backdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        SFX.play('tap');
    };

    const closeLightbox = () => {
        const backdrop = document.getElementById('lightboxBackdrop');
        if (!backdrop || !backdrop.classList.contains('open')) return;
        backdrop.classList.remove('open');
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        SFX.play('back');
    };

    const initLightbox = () => {
        const backdrop = document.getElementById('lightboxBackdrop');
        const closeBtn = document.getElementById('lightboxClose');
        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (backdrop) {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) closeLightbox();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLightbox();
        });
    };

    const applyLanguage = (lang) => {
        currentLang = lang === 'en' ? 'en' : 'es';
        localStorage.setItem('cos_lang', currentLang);
        document.documentElement.lang = currentLang;

        const dict = I18N[currentLang];
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        const langLabel = document.getElementById('langCode');
        if (langLabel) langLabel.textContent = currentLang === 'es' ? 'EN' : 'ES';

        if (typeof window.__updateConsoleScreenLang === 'function') window.__updateConsoleScreenLang();
        if (typeof window.__updateDockLang === 'function') window.__updateDockLang();
    };

    const initUI = () => {
        const navbar = document.getElementById('cosNavbar');
        window.addEventListener('scroll', () => {
            if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 18);
        }, { passive: true });

        // Theme Light/Dark Toggle (mirrors CosQuickPanelOverlay)
        const themeBtn = document.getElementById('themeToggleBtn');
        const syncThemeIcon = (isDark) => {
            if (!themeBtn) return;
            themeBtn.innerHTML = isDark
                ? '<i class="fa-solid fa-sun"></i>'
                : '<i class="fa-solid fa-moon"></i>';
            themeBtn.setAttribute('aria-pressed', String(isDark));
        };
        const urlTheme = new URLSearchParams(window.location.search).get('theme');
        if (urlTheme === 'dark' || (urlTheme !== 'light' && localStorage.getItem('cos_theme') === 'dark')) {
            document.body.classList.add('dark-mode');
            syncThemeIcon(true);
        } else {
            syncThemeIcon(false);
        }
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                const isDark = document.body.classList.toggle('dark-mode');
                localStorage.setItem('cos_theme', isDark ? 'dark' : 'light');
                syncThemeIcon(isDark);
                if (typeof window.__syncSettingsSwitches === 'function') window.__syncSettingsSwitches();
                SFX.play('tap');
            });
        }

        // Language Toggle
        const langBtn = document.getElementById('langToggle');
        if (langBtn) {
            langBtn.addEventListener('click', () => {
                SFX.play('tap');
                applyLanguage(currentLang === 'es' ? 'en' : 'es');
            });
        }

        // SFX Toggle
        const sfxBtn = document.getElementById('sfxToggle');
        const syncSfxIcon = () => {
            if (!sfxBtn) return;
            const on = SFX.isEnabled();
            sfxBtn.setAttribute('aria-pressed', String(on));
            sfxBtn.innerHTML = on
                ? '<i class="fa-solid fa-volume-high"></i>'
                : '<i class="fa-solid fa-volume-xmark"></i>';
        };
        if (sfxBtn) {
            syncSfxIcon();
            sfxBtn.addEventListener('click', () => {
                SFX.toggle();
                syncSfxIcon();
                if (typeof window.__syncSettingsSwitches === 'function') window.__syncSettingsSwitches();
            });
        }

        // Mobile Drawer
        const menuBtn = document.getElementById('mobileMenuBtn');
        const drawer = document.getElementById('mobileDrawer');
        if (menuBtn && drawer) {
            menuBtn.addEventListener('click', () => {
                const isOpen = drawer.classList.toggle('open');
                menuBtn.setAttribute('aria-expanded', String(isOpen));
                SFX.play('tap');
            });
            drawer.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', () => {
                    drawer.classList.remove('open');
                    menuBtn.setAttribute('aria-expanded', 'false');
                });
            });
        }

        // Scroll Reveal
        const reveals = document.querySelectorAll('.reveal');
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                            io.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
            );
            reveals.forEach((el) => {
                io.observe(el);
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight * 1.1) {
                    el.classList.add('visible');
                }
            });
        } else {
            reveals.forEach((el) => el.classList.add('visible'));
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        renderCosStickers();
        initCosDotGrid();
        initThreeScene();
        initUI();
        initHandheld3D();
        init3DCoverflow();
        initCosHub3D();
        initAchievementsStage();
        initDockNavigation();
        init2DAnalytics();
        initDockViewsInteractive();
        initTiltCards();
        initFAQ();
        initLightbox();
        applyLanguage(currentLang);
        if (typeof window.__syncSettingsSwitches === 'function') window.__syncSettingsSwitches();
    });
})();
