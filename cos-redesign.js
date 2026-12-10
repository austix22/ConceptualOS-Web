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
            colorTop: '#FB7185', colorBottom: '#E11D48',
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
            hero_badge: 'v1.1.6 · Android 9.0+',
            hero_title_1: 'Tus juegos,',
            hero_title_2: 'en una consola limpia.',
            hero_subtitle:
                'Organiza juegos de Android y emuladores con navegación nativa para mandos, biblioteca 3D, logros de RetroAchievements y panel rápido en partida.',
            hero_btn_dl: 'Lanzamiento oficial en Google Play',
            hero_btn_explore: 'Explorar funciones',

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

            exp_lib_t: 'Biblioteca 3D & Scraper HD',
            exp_lib_s: 'Carrusel 3D, XMB y carátulas automáticas desde ScreenScraper y SteamGridDB',
            exp_hub_t: 'Panel Rápido · COS HUB',
            exp_hub_s: 'Controla volumen, brillo, logros, música BGM, notas y temperaturas sobre cualquier juego',
            exp_stats_t: 'Estadísticas & Diagramas 2D',
            exp_stats_s: 'Gráfica interactiva por columnas, diagrama circular de sistemas y medidores de rendimiento',

            feat_kicker: 'CARACTERÍSTICAS DE LA APP',
            feat_title: 'Transforma tu Android en una consola pura.',
            feat_desc: 'COS Launcher es un frontend nativo de alto rendimiento desarrollado en Kotlin y Jetpack Compose. Diseñado específicamente para portátiles Android, consolas dedicadas y Smart TVs con navegación nativa por mando.',
            feat_list_h: 'Capacidades del Sistema',
            fl_1_t: 'Carátulas HD Multi-Fuente',
            fl_1_d: 'Conexión directa con ScreenScraper, SteamGridDB, IGDB e iiDB.',
            fl_2_t: 'Panel Rápido COS HUB & SoundBytes',
            fl_2_d: 'Ajustes de brillo, volumen, notas y SoundBytes sobre cualquier juego.',
            fl_3_t: 'RetroAchievements & rcheevos',
            fl_3_d: 'Sincronización en tiempo real de trofeos y progreso Hardcore.',
            fl_4_t: 'Control Nivel Consola (XInput)',
            fl_4_d: 'Navegación fluida sin necesidad de tocar la pantalla táctil.',
            exp_dl_t: 'Descargas Oficiales & Live Wallpaper',
            exp_dl_s: 'Google Play Store, COS Store Complements y Conceptual Live Wallpaper sin anuncios',

            hub_playing_tag: 'JUGANDO AHORA',
            hub_playing_sub: 'RetroAchievements activo · 25 / 50 logros',
            hub_vol: 'Volumen',
            hub_bright: 'Brillo',
            hub_dnd: 'No molestar',
            hub_note_ph: 'Notas rápidas en partida...',
            hub_bgm_tag: 'MÚSICA AMBIENTAL',
            hub_bat: 'Batería',
            hub_pad: 'Mando',
            hub_f1_t: 'Jugando ahora & Logros',
            hub_f1_d: 'Consulta logros de RetroAchievements sin cerrar el emulador.',
            hub_f2_t: 'Brillo, Volumen y Notas',
            hub_f2_d: 'Ajustes instantáneos Aurora sobre la pantalla de juego.',
            hub_f3_t: 'Reproductor BGM y Telemetría',
            hub_f3_d: 'Banda sonora ambiental más temperaturas en vivo.',

            chart_cols_title: 'Actividad por Columnas',
            chart_tab_week: 'Semana',
            chart_tab_consoles: 'Sistemas',
            chart_tab_trophies: 'Logros',
            chart_donut_title: 'Diagrama Circular',
            leg_emu: 'Emuladores',
            leg_nat: 'Android Nativos',
            leg_ports: 'Ports & Indie',
            leg_fav: 'Favoritos',
            gauge_ui: 'Fluidez UI',
            gauge_ram: 'Huella RAM',
            gauge_ads: 'Sin anuncios',

            dl1_badge: 'TIENDA OFICIAL',
            dl1_title: 'COS Launcher',
            dl1_desc: 'Instala la aplicación oficial de forma segura directamente desde Google Play Store.',
            dl1_btn: 'Abrir en Google Play',
            dl2_badge: 'EXTENSIÓN OFICIAL',
            dl2_title: 'COS Store Complements',
            dl2_desc: 'Instala esta extensión oficial para desbloquear más secciones, emuladores y paquetes de audio dentro de la tienda.',
            dl2_btn: 'Descargar APK de la Extensión',
            wp_btn: 'Live Wallpaper',

            faq_eyebrow: 'ACERCA DE & PREGUNTAS FRECUENTES',
            faq_q1: '¿Qué dispositivos Android son compatibles?',
            faq_a1: 'Funciona desde Android 9.0 en adelante en portátiles Android, teléfonos, tablets y Android TV.',
            faq_q2: '¿Incluye juegos o emuladores?',
            faq_a2: 'No. Es una interfaz limpia que organiza tus propios emuladores y juegos con carátulas HD y lanzamiento directo.',
            faq_q3: '¿Es gratis o tiene suscripción?',
            faq_a3: 'Gratis y sin anuncios con juegos ilimitados, COS HUB, scraper y 2 consolas. Desbloqueo único opcional de $1.50 USD para consolas ilimitadas.',

            support_title: 'Proyecto independiente hecho en Costa Rica.',
            support_desc: 'Creado con dedicación por Austin González para una experiencia de consola ligera y sin anuncios.',
            support_kofi: 'Apoyar en Ko-fi',
            footer_rights: '© 2026 COS Launcher.',
            footer_dev: 'Desarrollado por',

            news_kicker: 'LECTOR RSS & CANALES',
            tab_news_h: 'Novedades en COS Launcher',
            news_pill: 'Feeds RSS + YouTube',
            filter_all: 'Todos',
            filter_dev: 'COS Updates',
            filter_handheld: 'Portátiles',
            news_c1_tag: 'FUENTES PROPIAS',
            news_c1_t: 'Agrega tus feeds RSS y canales',
            news_c1_d: 'Sigue portales gaming y canales de YouTube directamente desde el dock sin salir a un navegador externo.',
            news_c2_tag: 'DISEÑO EDITORIAL',
            news_c2_t: 'Navegación cómoda con cruceta',
            news_c2_d: 'Tarjetas destacadas en cuadrícula limpia para explorar noticias recientes y reproducir videos al instante.',

            store_kicker: 'EXTENSIÓN DE TIENDA',
            tab_store_h: 'COS Store & Complementos',
            store_c1_t: 'Música y Sonidos UI',
            store_c1_d: 'Descarga paquetes de efectos táctiles y pistas ambientales para personalizar tu menú.',
            store_c2_t: 'Emuladores y Ports',
            store_c2_d: 'Explora accesos rápidos verificados para configurar cada plataforma en pocos pasos.',
            store_c3_t: 'Complemento Oficial',
            store_c3_d: 'Instala COS Store Complements una vez y desbloquea nuevas secciones dentro de la app.',

            gal_kicker: 'ÁLBUM INTEGRADO',
            tab_gallery_h: 'Galería y Capturas',
            gal_pill: 'Visor HD · Clic para ampliar',
            gal_s1_t: 'Inicio & Dock',
            gal_s1_d: 'Stickers troquelados y carrusel',
            gal_s2_t: 'Biblioteca HD',
            gal_s2_d: 'Cuadrícula, filtros LB/RB y orden',
            gal_s3_t: 'Ajustes de Consola',
            gal_s3_d: 'Wi-Fi, Bluetooth, ROMs y temas',

            gp_kicker: 'NAVEGACIÓN NATIVA',
            tab_gamepad_h: 'Mandos y Controles',
            gp_pill: 'Probador interactivo + Háptica',
            gp_board_t: 'Botones en Tiempo Real',
            gp_press: 'Pulsa un botón',
            gp_radar_t: 'Radar 2D de Stick',
            gp_radar_hint: 'Mueve el cursor aquí para probar la precisión del stick.',

            ra_eyebrow: 'MOTOR RCHEEVOS · RETROACHIEVEMENTS',
            ra_title_1: 'Vitrina de Trofeos',
            ra_pill: 'Puntos, Hardcore y Maestría',
            ra_default_insp: 'Primer campeón · 5 PTS — Sincronización automática rcheevos',
            ra_b1: 'Campeón',
            ra_b2: 'En partida',
            ra_b3: 'Hardcore',
            ra_b4: 'Maestro',

            set_kicker: 'SISTEMA Y APARIENCIA',
            tab_settings_h: 'Configuración de Consola',
            set_pill: 'Wi-Fi · Bluetooth · ROMs · Temas',
            set_dark_t: 'Modo Oscuro (CosPalettes.Dark)',
            set_dark_d: 'Alterna entre el lienzo claro Aurora y carbón mate.',
            set_sfx_t: 'Sonidos de Interfaz',
            set_sfx_d: 'Audio táctil de COS Launcher al navegar.',
            set_lang_t: 'Idioma de Pantalla',
            set_lang_d: 'Español e Inglés en tiempo real.',
            set_shot_t: 'Vista real dentro de la app',
            set_shot_d: 'Explora la captura oficial de Ajustes de Consola.',

            info_kicker: 'ACERCA DE · ESPECIFICACIONES · CONTACTO',
            tab_info_h: 'Acerca de COS Launcher',
            info_c1_d: 'Frontend Android nativo · Gratis y 0 anuncios.',
            info_c2_t: '+25 Plataformas Soportadas',
            info_c2_d: 'Android, PS2, PSP, GBA, N64, GC, Wii, Dreamcast y más.',
            info_c3_t: 'Privacidad Total',
            info_c3_d: 'Cero rastreadores ni publicidad; tus ROMs permanecen locales.'
        },
        en: {
            hero_badge: 'v1.1.6 · Android 9.0+',
            hero_title_1: 'Your games,',
            hero_title_2: 'in a clean console.',
            hero_subtitle:
                'Organize Android games and emulators with native controller navigation, a 3D library, RetroAchievements tracking, and an in-game quick overlay.',
            hero_btn_dl: 'Official release on Google Play',
            hero_btn_explore: 'Explore features',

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

            exp_lib_t: '3D Library & HD Scraper',
            exp_lib_s: '3D Coverflow, XMB view, and automatic box art via ScreenScraper & SteamGridDB',
            exp_hub_t: 'Quick Overlay · COS HUB',
            exp_hub_s: 'Adjust volume, brightness, trophies, BGM music, notes, and live temps over any game',
            exp_stats_t: 'Analytics & 2D Diagrams',
            exp_stats_s: 'Interactive column bars, system breakdown donut diagram, and performance gauges',
            exp_dl_t: 'Official Downloads & Live Wallpaper',
            exp_dl_s: 'Google Play Store, COS Store Complements, and Conceptual Live Wallpaper — zero ads',

            feat_kicker: 'APP FEATURES',
            feat_title: 'Transform your Android into a pure console.',
            feat_desc: 'COS Launcher is a high-performance native frontend built in Kotlin and Jetpack Compose. Specifically designed for Android handhelds, dedicated consoles, and Smart TVs with native controller navigation.',
            feat_list_h: 'System Capabilities',
            fl_1_t: 'Multi-Source HD Box Art',
            fl_1_d: 'Direct integration with ScreenScraper, SteamGridDB, IGDB, and iiDB.',
            fl_2_t: 'COS HUB Overlay & SoundBytes',
            fl_2_d: 'Adjust brightness, volume, notes, and trigger SoundBytes over any game.',
            fl_3_t: 'RetroAchievements & rcheevos',
            fl_3_d: 'Real-time trophy tracking and Hardcore progress sync.',
            fl_4_t: 'Console-Level Control (XInput)',
            fl_4_d: 'Smooth navigation with zero need to touch the screen.',

            hub_playing_tag: 'NOW PLAYING',
            hub_playing_sub: 'RetroAchievements active · 25 / 50 trophies',
            hub_vol: 'Volume',
            hub_bright: 'Brightness',
            hub_dnd: 'Do Not Disturb',
            hub_note_ph: 'Quick in-game notes...',
            hub_bgm_tag: 'AMBIENT MUSIC',
            hub_bat: 'Battery',
            hub_pad: 'Gamepad',
            hub_f1_t: 'Now Playing & Live Trophies',
            hub_f1_d: 'Check RetroAchievements progress without closing your emulator.',
            hub_f2_t: 'Brightness, Volume & Notes',
            hub_f2_d: 'Instant Aurora sliders right over the active game screen.',
            hub_f3_t: 'BGM Player & Telemetry',
            hub_f3_d: 'Ambient soundtrack playback plus live device temperatures.',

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

            dl1_badge: 'OFFICIAL STORE',
            dl1_title: 'COS Launcher',
            dl1_desc: 'Safely install and update the official launcher from the Google Play Store.',
            dl1_btn: 'Launch on Google Play',
            dl2_badge: 'OFFICIAL PLUGIN',
            dl2_title: 'COS Store Complements',
            dl2_desc: 'Install this official extension to unlock extra store sections, emulators, themes, and audio packs.',
            dl2_btn: 'Download Extension APK',
            wp_btn: 'Live Wallpaper',

            faq_eyebrow: 'ABOUT & FAQ',
            faq_q1: 'Which Android devices are supported?',
            faq_a1: 'Runs on Android 9.0 and higher across Android handhelds, phones, tablets, and Android TV.',
            faq_q2: 'Does it include games or emulators?',
            faq_a2: 'No. It is a clean visual frontend organizing your own emulators and games with HD box art and instant launch.',
            faq_q3: 'Is it free or subscription-based?',
            faq_a3: 'Free and ad-free with unlimited games, COS HUB, scraper, and 2 consoles. Optional $1.50 one-time unlock for unlimited consoles.',

            support_title: 'Independently built in Costa Rica.',
            support_desc: 'Crafted by Austin González to deliver a lightweight, focused, and ad-free console experience.',
            support_kofi: 'Support on Ko-fi',
            footer_rights: '© 2026 COS Launcher.',
            footer_dev: 'Developed by',

            news_kicker: 'RSS READER & CHANNELS',
            tab_news_h: 'Gaming News in COS',
            news_pill: 'RSS Feeds + YouTube',
            filter_all: 'All',
            filter_dev: 'COS Updates',
            filter_handheld: 'Handhelds',
            news_c1_tag: 'CUSTOM SOURCES',
            news_c1_t: 'Add your RSS feeds & channels',
            news_c1_d: 'Follow gaming outlets and YouTube channels straight from the dock without switching apps.',
            news_c2_tag: 'EDITORIAL GRID',
            news_c2_t: 'Comfortable D-pad browsing',
            news_c2_d: 'Clean featured cards to browse recent gaming stories and launch video playback right away.',

            store_kicker: 'STORE EXTENSION',
            tab_store_h: 'COS Store & Add-ons',
            store_c1_t: 'Music & UI Sounds',
            store_c1_d: 'Download tactile sound effect packs and ambient BGM tracks to customize your home menu.',
            store_c2_t: 'Emulators & Ports',
            store_c2_d: 'Browse verified quick links to set up each gaming platform in just a few taps.',
            store_c3_t: 'Official Companion',
            store_c3_d: 'Install COS Store Complements once to unlock new curated tabs directly inside the app.',

            gal_kicker: 'BUILT-IN ALBUM',
            tab_gallery_h: 'Gallery & Screenshots',
            gal_pill: 'HD Viewer · Click to enlarge',
            gal_s1_t: 'Home & Dock',
            gal_s1_d: 'Die-cut stickers & carousel',
            gal_s2_t: 'HD Library',
            gal_s2_d: 'Grid view, LB/RB filters & sorting',
            gal_s3_t: 'Console Settings',
            gal_s3_d: 'Wi-Fi, Bluetooth, ROMs & themes',

            gp_kicker: 'NATIVE NAVIGATION',
            tab_gamepad_h: 'Controllers & Input',
            gp_pill: 'Interactive tester + Haptics',
            gp_board_t: 'Live Input Tester',
            gp_press: 'Press any button',
            gp_radar_t: '2D Stick Radar',
            gp_radar_hint: 'Move pointer here to test analog stick precision.',

            ra_eyebrow: 'RCHEEVOS ENGINE · RETROACHIEVEMENTS',
            ra_title_1: 'Trophy Showcase',
            ra_pill: 'Points, Hardcore & Mastery',
            ra_default_insp: 'First Champion · 5 PTS — Automatic rcheevos sync',
            ra_b1: 'Champion',
            ra_b2: 'In-Game',
            ra_b3: 'Hardcore',
            ra_b4: 'Mastered',

            set_kicker: 'SYSTEM & APPEARANCE',
            tab_settings_h: 'Console Settings',
            set_pill: 'Wi-Fi · Bluetooth · ROMs · Themes',
            set_dark_t: 'Dark Mode (CosPalettes.Dark)',
            set_dark_d: 'Switch smoothly between Aurora Light and matte Charcoal.',
            set_sfx_t: 'Interface Sounds',
            set_sfx_d: 'Tactile COS Launcher UI audio while navigating.',
            set_lang_t: 'Display Language',
            set_lang_d: 'Switch Spanish and English in real time.',
            set_shot_t: 'Real in-app view',
            set_shot_d: 'Inspect the official Console Settings screenshot.',

            info_kicker: 'ABOUT · SPECS · CONTACT',
            tab_info_h: 'About COS Launcher',
            info_c1_d: 'Native Android frontend · Free & 0 ads.',
            info_c2_t: '+25 Supported Platforms',
            info_c2_d: 'Android, PS2, PSP, GBA, N64, GC, Wii, Dreamcast & more.',
            info_c3_t: 'Total Privacy',
            info_c3_d: 'Zero trackers or ads; your ROM files always stay local.'
        }
    };

    let currentLang = localStorage.getItem('cos_lang') === 'en' ? 'en' : 'es';
    let currentScreenIdx = 0;
    let currentDockIdx = 0;

    /* ----------------------------------------------------------------------
       3. Tactile Console SFX & Official BGM (Glass Breeze)
       ---------------------------------------------------------------------- */
    const SFX = (() => {
        let enabled = localStorage.getItem('cos_sfx') !== 'off';
        let sndMove = null;
        let sndTap = null;
        let sndBack = null;
        let sndOpen = null;

        // Sonidos nativos específicos de pestañas de COS Launcher (UiSoundManager.kt)
        let sndTabHome = null;
        let sndTabNews = null;
        let sndTabStore = null;
        let sndTabGallery = null;
        let sndTabGamepad = null;
        let sndTabAchievements = null;
        let sndTabSettings = null;

        const initAudio = () => {
            if (!sndMove) { sndMove = new Audio('m4a/sf_movimiento.wav'); sndMove.volume = 0.20; }
            if (!sndTap) { sndTap = new Audio('m4a/sf_guardarconfirmar.wav'); sndTap.volume = 0.22; }
            if (!sndBack) { sndBack = new Audio('m4a/sf_volvercancelar.wav'); sndBack.volume = 0.20; }
            if (!sndOpen) { sndOpen = new Audio('m4a/sf_abrirventanacentral.wav'); sndOpen.volume = 0.22; }

            if (!sndTabHome) { sndTabHome = new Audio('m4a/sf_inicio.wav'); sndTabHome.volume = 0.26; }
            if (!sndTabNews) { sndTabNews = new Audio('m4a/sf_novedades.wav'); sndTabNews.volume = 0.26; }
            if (!sndTabStore) { sndTabStore = new Audio('m4a/sf_tienda.wav'); sndTabStore.volume = 0.26; }
            if (!sndTabGallery) { sndTabGallery = new Audio('m4a/sf_galeria.wav'); sndTabGallery.volume = 0.26; }
            if (!sndTabGamepad) { sndTabGamepad = new Audio('m4a/sf_mandos.wav'); sndTabGamepad.volume = 0.26; }
            if (!sndTabAchievements) { sndTabAchievements = new Audio('m4a/sf_logros.wav'); sndTabAchievements.volume = 0.26; }
            if (!sndTabSettings) { sndTabSettings = new Audio('m4a/sf_config.wav'); sndTabSettings.volume = 0.26; }
        };

        const play = (type = 'tap') => {
            if (!enabled) return;
            setTimeout(() => {
                initAudio();

                let audioObj = null;
                if (type === 'move') audioObj = sndMove;
                else if (type === 'back') audioObj = sndBack;
                else if (type === 'open') audioObj = sndOpen;
                else if (type === 'tap') audioObj = sndTap;
                else if (type === 'tab_home') audioObj = sndTabHome;
                else if (type === 'tab_news') audioObj = sndTabNews;
                else if (type === 'tab_store') audioObj = sndTabStore;
                else if (type === 'tab_gallery') audioObj = sndTabGallery;
                else if (type === 'tab_gamepad') audioObj = sndTabGamepad;
                else if (type === 'tab_achievements') audioObj = sndTabAchievements;
                else if (type === 'tab_settings') audioObj = sndTabSettings;
                else if (type === 'tab_info') audioObj = sndOpen;

                if (!audioObj || !audioObj.src) return;
                try {
                    const sound = new Audio(audioObj.src);
                    sound.volume = audioObj.volume;
                    sound.play().catch(() => {});
                } catch (_) {}
            }, 0);
        };

        let bgmAudio = null;
        let bgmPlaying = false;

        const toggleBgm = () => {
            if (!bgmAudio) {
                bgmAudio = new Audio('m4a/glassbreeze.wav');
                bgmAudio.volume = 0.12;
                bgmAudio.loop = true;
            }
            bgmPlaying = !bgmPlaying;
            if (bgmPlaying) {
                bgmAudio.play().then(() => {
                    bgmPlaying = true;
                }).catch(() => {
                    bgmPlaying = false;
                });
            } else {
                bgmAudio.pause();
                bgmPlaying = false;
            }
            return bgmPlaying;
        };

        const toggle = () => {
            enabled = !enabled;
            localStorage.setItem('cos_sfx', enabled ? 'on' : 'off');
            if (enabled) {
                play('open');
            }
            return enabled;
        };

        return { play, toggle, toggleBgm, isEnabled: () => enabled, isBgmPlaying: () => bgmPlaying };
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

        // Polyfill de roundRect para Canvas 2D en cualquier navegador
        if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
            CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
                let rx = 0, ry = 0;
                if (typeof r === 'number') rx = ry = r;
                else if (Array.isArray(r)) { rx = r[0] || 0; ry = r[1] || r[0] || 0; }
                this.beginPath();
                this.moveTo(x + rx, y);
                this.lineTo(x + w - rx, y);
                this.quadraticCurveTo(x + w, y, x + w, y + ry);
                this.lineTo(x + w, y + h - ry);
                this.quadraticCurveTo(x + w, y + h, x + w - rx, y + h);
                this.lineTo(x + rx, y + h);
                this.quadraticCurveTo(x, y + h, x, y + h - ry);
                this.lineTo(x, y + rx);
                this.quadraticCurveTo(x, y, x + rx, y);
                this.closePath();
                return this;
            };
        }

        const createDockStickerTexture = (iconType, hexColor) => {
            const w = 512;
            const h = 512;
            const c = document.createElement('canvas');
            c.width = w;
            c.height = h;
            const g = c.getContext('2d');
            if (!g) return null;

            g.clearRect(0, 0, w, h);
            g.imageSmoothingEnabled = true;
            g.imageSmoothingQuality = 'high';

            const baseStr = '#' + new THREE.Color(hexColor).getHexString();

            // 1. Die-cut white outer rim circle
            g.fillStyle = '#FFFFFF';
            g.beginPath();
            g.arc(256, 256, 236, 0, Math.PI * 2);
            g.fill();

            // 2. Inner sticker circle in official console accent color
            g.fillStyle = baseStr;
            g.beginPath();
            g.arc(256, 256, 208, 0, Math.PI * 2);
            g.fill();

            // 3. Official crisp white vector icon in center
            g.fillStyle = '#FFFFFF';
            g.strokeStyle = '#FFFFFF';
            g.lineCap = 'round';
            g.lineJoin = 'round';

            if (iconType === 'NEWS') {
                g.beginPath();
                g.roundRect(110, 110, 292, 210, 48);
                g.fill();
                g.beginPath();
                g.moveTo(210, 320);
                g.lineTo(256, 385);
                g.lineTo(302, 320);
                g.close();
                g.fill();
                g.fillStyle = baseStr;
                g.beginPath();
                g.roundRect(150, 160, 212, 34, 17);
                g.roundRect(150, 220, 140, 34, 17);
                g.fill();
            } else if (iconType === 'ACHIEVEMENTS') {
                g.beginPath();
                g.roundRect(140, 110, 232, 160, [16, 16, 96, 96]);
                g.fill();
                g.lineWidth = 26;
                g.beginPath();
                g.arc(130, 170, 45, Math.PI * 0.5, Math.PI * 1.5);
                g.stroke();
                g.beginPath();
                g.arc(382, 170, 45, Math.PI * 1.5, Math.PI * 0.5);
                g.stroke();
                g.fillRect(230, 260, 52, 70);
                g.beginPath();
                g.roundRect(170, 320, 172, 48, 18);
                g.fill();
                g.fillStyle = baseStr;
                const star = new Path2D("M256,132 L266,162 L298,162 L272,181 L282,211 L256,192 L230,211 L240,181 L214,162 L246,162 Z");
                g.fill(star);
            } else if (iconType === 'STORE') {
                g.beginPath();
                g.roundRect(130, 170, 252, 230, 36);
                g.fill();
                g.lineWidth = 28;
                g.beginPath();
                g.arc(256, 170, 68, Math.PI, 0);
                g.stroke();
            } else if (iconType === 'GALLERY') {
                g.beginPath();
                g.roundRect(110, 110, 292, 292, 44);
                g.fill();
                g.fillStyle = baseStr;
                g.beginPath();
                g.arc(190, 190, 34, 0, Math.PI * 2);
                g.fill();
                g.beginPath();
                g.moveTo(140, 350);
                g.lineTo(240, 230);
                g.lineTo(320, 350);
                g.close();
                g.fill();
            } else if (iconType === 'GAMEPAD') {
                g.beginPath();
                g.roundRect(100, 150, 312, 212, 72);
                g.fill();
                g.fillStyle = baseStr;
                g.fillRect(172, 218, 20, 56);
                g.fillRect(154, 236, 56, 20);
                g.beginPath();
                g.arc(310, 226, 12, 0, Math.PI * 2);
                g.arc(338, 254, 12, 0, Math.PI * 2);
                g.arc(310, 282, 12, 0, Math.PI * 2);
                g.arc(282, 254, 12, 0, Math.PI * 2);
                g.fill();
            } else if (iconType === 'SETTINGS') {
                const cx = 256, cy = 256;
                g.beginPath();
                g.arc(cx, cy, 150, 0, Math.PI * 2);
                g.fill();
                g.lineWidth = 42;
                for (let i = 0; i < 6; i++) {
                    const angle = (i * Math.PI) / 3;
                    g.beginPath();
                    g.moveTo(cx + Math.cos(angle) * 120, cy + Math.sin(angle) * 120);
                    g.lineTo(cx + Math.cos(angle) * 185, cy + Math.sin(angle) * 185);
                    g.stroke();
                }
                g.fillStyle = baseStr;
                g.beginPath();
                g.arc(cx, cy, 60, 0, Math.PI * 2);
                g.fill();
            }

            const tex = new THREE.CanvasTexture(c);
            tex.generateMipmaps = true;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 8;
            return tex;
        };

        const build3DDockStickerBadge = (iconType, hexColor) => {
            const g = new THREE.Group();

            const stickerTex = createDockStickerTexture(iconType, hexColor);

            // Cilindro 3D macizo estilo medalla/sticker troquelado
            const radius = 0.95;
            const height = 0.18;
            const cylinderGeo = new THREE.CylinderGeometry(radius, radius, height, 36);

            // Materiales: Borde lateral 100% blanco troquelado macizo + tapas con transparencia alphaTest=0.05
            const whiteRimMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
            const faceMat = new THREE.MeshBasicMaterial({
                map: stickerTex,
                transparent: true,
                alphaTest: 0.05,
                side: THREE.DoubleSide
            });

            // En Three.js CylinderGeometry: [0]=lados, [1]=tapa superior (frente), [2]=tapa inferior (atrás)
            const cylinderMesh = new THREE.Mesh(cylinderGeo, [whiteRimMat, faceMat, faceMat]);
            cylinderMesh.rotation.x = Math.PI / 2; // Orientar la tapa hacia la cámara
            g.add(cylinderMesh);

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

        // 14 Stickers flotantes 3D oficiales usando los 6 accesos del Dock de COS Launcher
        const specs = [
            { obj: build3DDockStickerBadge('NEWS', 0xE11D48), nx: -0.85, ny: 0.70, z: 1.5, scale: 1.25, vx: 0.18, vy: -0.11 },
            { obj: build3DDockStickerBadge('ACHIEVEMENTS', 0xF59E0B), nx: 0.85, ny: 0.65, z: 1.2, scale: 1.25, vx: -0.16, vy: -0.11 },
            { obj: build3DDockStickerBadge('STORE', 0xEA580C), nx: -0.82, ny: -0.55, z: 1.8, scale: 1.30, vx: 0.17, vy: 0.11 },
            { obj: build3DDockStickerBadge('GALLERY', 0x0284C7), nx: 0.82, ny: -0.58, z: 1.4, scale: 1.25, vx: -0.17, vy: 0.12 },
            { obj: build3DDockStickerBadge('GAMEPAD', 0x10B981), nx: -0.45, ny: 0.82, z: 0.5, scale: 1.20, vx: 0.19, vy: 0.09 },
            { obj: build3DDockStickerBadge('SETTINGS', 0x7C3AED), nx: 0.45, ny: 0.78, z: 0.8, scale: 1.20, vx: -0.19, vy: -0.12 },
            { obj: build3DDockStickerBadge('NEWS', 0xE11D48), nx: -0.42, ny: -0.78, z: 0.2, scale: 1.15, vx: -0.14, vy: 0.15 },
            { obj: build3DDockStickerBadge('ACHIEVEMENTS', 0xF59E0B), nx: 0.42, ny: -0.82, z: 0.4, scale: 1.20, vx: 0.18, vy: 0.12 },
            { obj: build3DDockStickerBadge('STORE', 0xEA580C), nx: -0.92, ny: 0.08, z: 1.0, scale: 1.25, vx: 0.16, vy: 0.14 },
            { obj: build3DDockStickerBadge('GALLERY', 0x0284C7), nx: 0.92, ny: -0.08, z: 1.0, scale: 1.25, vx: -0.16, vy: -0.12 },
            { obj: build3DDockStickerBadge('GAMEPAD', 0x10B981), nx: -0.12, ny: 0.92, z: -0.5, scale: 1.10, vx: 0.15, vy: -0.11 },
            { obj: build3DDockStickerBadge('SETTINGS', 0x7C3AED), nx: 0.12, ny: -0.92, z: -0.5, scale: 1.10, vx: 0.17, vy: 0.11 },
            { obj: build3DDockStickerBadge('NEWS', 0xE11D48), nx: -0.68, ny: 0.12, z: -1.2, scale: 1.05, vx: -0.14, vy: 0.11 },
            { obj: build3DDockStickerBadge('ACHIEVEMENTS', 0xF59E0B), nx: 0.68, ny: -0.12, z: -1.2, scale: 1.05, vx: 0.14, vy: -0.11 }
        ];

        const meshes = specs.map((s, idx) => {
            const o = s.obj;
            const b = getBoundsAtZ(s.z);
            const px = s.nx * b.halfW;
            const py = s.ny * b.halfH;
            o.position.set(px, py, s.z);
            o.scale.setScalar(s.scale);
            o.userData = {
                z: s.z,
                vx: s.vx,
                vy: s.vy,
                rotX: (0.28 + (idx % 3) * 0.14) * 0.5,
                rotY: (0.42 + (idx % 4) * 0.16) * 0.5,
                rotZ: (0.15 + (idx % 2) * 0.12) * 0.5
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

                // Seamless screen wrapping
                if (m.position.x > b.halfW + pad) m.position.x = -b.halfW - pad;
                if (m.position.x < -b.halfW - pad) m.position.x = b.halfW + pad;
                if (m.position.y > b.halfH + pad) m.position.y = -b.halfH - pad;
                if (m.position.y < -b.halfH - pad) m.position.y = b.halfH + pad;

                // Rotación continua de 360 grados fluida en 3D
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

        positionIndicator(segBtns[0]);
        requestAnimationFrame(() => positionIndicator(segBtns[0]));
        window.addEventListener('load', () => positionIndicator(segBtns[currentScreenIdx]));
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => positionIndicator(segBtns[currentScreenIdx]));
        }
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
        window.__relayoutCoverflow = layoutCoverflow;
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

        let activeTile = badges.find((b) => b.classList.contains('active')) || badges[0];

        const renderBadge = (tile) => {
            const title = currentLang === 'en'
                ? (tile.getAttribute('data-ra-title-en') || tile.getAttribute('data-ra-title') || '')
                : (tile.getAttribute('data-ra-title') || '');
            const desc = currentLang === 'en'
                ? (tile.getAttribute('data-ra-desc-en') || tile.getAttribute('data-ra-desc') || '')
                : (tile.getAttribute('data-ra-desc') || '');
            const pts = tile.getAttribute('data-ra-pts') || '';
            inspector.textContent = `${title} · ${pts} — ${desc}`;
        };

        badges.forEach((tile) => {
            const activate = (playSound) => {
                activeTile = tile;
                badges.forEach((b) => b.classList.remove('active'));
                tile.classList.add('active');
                renderBadge(tile);
                if (playSound) SFX.play('tap');
            };
            tile.addEventListener('click', () => activate(true));
            tile.addEventListener('mouseenter', () => activate(false));
        });

        window.__updateAchievementsLang = () => {
            if (activeTile) renderBadge(activeTile);
        };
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

        const positionDockRing = (activeTab) => {
            const ring = document.getElementById('cosDockFocusRing');
            const dockPill = document.getElementById('cosBottomDock');
            if (!ring || !activeTab || !dockPill) return;

            const pillRect = dockPill.getBoundingClientRect();
            const tabRect = activeTab.getBoundingClientRect();

            if (tabRect.width === 0 || pillRect.width === 0) return;

            const ringSize = tabRect.height + 6;
            const leftOffset = (tabRect.left - pillRect.left) - 3;
            const topOffset = (tabRect.top - pillRect.top) - 3;

            ring.style.width = `${ringSize}px`;
            ring.style.height = `${ringSize}px`;
            ring.style.transform = `translate3d(${leftOffset.toFixed(1)}px, ${topOffset.toFixed(1)}px, 0)`;
        };

        const switchView = (targetId, playSound = true) => {
            activeView = targetId;
            let activeLabel = '';

            dockTabs.forEach((tab) => {
                const isTarget = tab.getAttribute('data-dock-target') === targetId;
                tab.classList.toggle('active', isTarget);
                tab.setAttribute('aria-selected', String(isTarget));
                if (isTarget) {
                    activeLabel = getTabLabel(tab);
                    requestAnimationFrame(() => positionDockRing(tab));
                }
            });

            viewPanels.forEach((panel) => {
                const isTarget = panel.getAttribute('data-view-panel') === targetId;
                panel.classList.toggle('active', isTarget);
                panel.setAttribute('aria-hidden', String(!isTarget));
            });

            if (activeTabBadgeText && activeLabel) {
                activeTabBadgeText.textContent = activeLabel;
            }

            if (playSound) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                SFX.play('tab_' + targetId);
            }
        };

        dockTabs.forEach((tab) => {
            const targetId = tab.getAttribute('data-dock-target');
            tab.addEventListener('click', () => switchView(targetId, true));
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
            const cur = dockTabs.find((t) => t.classList.contains('active')) || dockTabs[0];
            if (cur) positionDockRing(cur);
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

        const activeNow = dockTabs.find((t) => t.classList.contains('active')) || dockTabs[0];
        if (activeNow) positionDockRing(activeNow);

        window.addEventListener('resize', () => {
            const activeCur = dockTabs.find((t) => t.classList.contains('active')) || dockTabs[0];
            if (activeCur) positionDockRing(activeCur);
        });

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                const activeCur = dockTabs.find((t) => t.classList.contains('active')) || dockTabs[0];
                if (activeCur) positionDockRing(activeCur);
            });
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

        const CHART_DATASETS_I18N = {
            es: {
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
            },
            en: {
                week: {
                    total: 'Total: 21.4 hrs',
                    avg: 'Avg: 3.1 hrs / day',
                    bars: [
                        { lbl: 'Mon', pct: 46, tip: 'Monday · 2.2 hrs played' },
                        { lbl: 'Tue', pct: 64, tip: 'Tuesday · 3.1 hrs played' },
                        { lbl: 'Wed', pct: 54, tip: 'Wednesday · 2.6 hrs played' },
                        { lbl: 'Thu', pct: 76, tip: 'Thursday · 3.7 hrs played' },
                        { lbl: 'Fri', pct: 96, tip: 'Friday · 4.8 hrs played' },
                        { lbl: 'Sat', pct: 72, tip: 'Saturday · 3.4 hrs played' },
                        { lbl: 'Sun', pct: 36, tip: 'Sunday · 1.6 hrs played' }
                    ]
                },
                consoles: {
                    total: 'Total: 148 games',
                    avg: '7 active systems',
                    bars: [
                        { lbl: 'AND', pct: 84, tip: 'Android Native · 38 titles' },
                        { lbl: 'GBA', pct: 92, tip: '32-Bit Handheld · 44 titles' },
                        { lbl: 'PSX', pct: 68, tip: '3D Classics · 24 titles' },
                        { lbl: 'SNES', pct: 54, tip: '16-Bit · 18 titles' },
                        { lbl: 'PSP', pct: 48, tip: 'Widescreen · 12 titles' },
                        { lbl: 'NDS', pct: 36, tip: 'Dual Screen · 8 titles' },
                        { lbl: 'IND', pct: 28, tip: 'Indie Ports · 4 titles' }
                    ]
                },
                trophies: {
                    total: 'Total: 1,240 pts',
                    avg: '34 / 50 trophies',
                    bars: [
                        { lbl: 'W1', pct: 32, tip: 'Week 1 · 120 pts' },
                        { lbl: 'W2', pct: 52, tip: 'Week 2 · 195 pts' },
                        { lbl: 'W3', pct: 44, tip: 'Week 3 · 160 pts' },
                        { lbl: 'W4', pct: 78, tip: 'Week 4 · 260 pts' },
                        { lbl: 'W5', pct: 66, tip: 'Week 5 · 215 pts' },
                        { lbl: 'W6', pct: 92, tip: 'Week 6 · 290 pts' },
                        { lbl: 'NOW', pct: 58, tip: 'Current session · +95 pts' }
                    ]
                }
            }
        };

        let currentMode = 'week';
        let activeBarIdx = 4;

        const renderColumns = (modeKey) => {
            currentMode = modeKey || 'week';
            if (!colGrid) return;
            const sets = CHART_DATASETS_I18N[currentLang] || CHART_DATASETS_I18N.es;
            const data = sets[currentMode] || sets.week;
            if (colTotal) colTotal.textContent = data.total;
            if (colAvg) colAvg.textContent = data.avg;

            colGrid.innerHTML = '';
            data.bars.forEach((b, idx) => {
                const item = document.createElement('div');
                item.className = 'col-bar-item' + (idx === activeBarIdx ? ' active' : '');
                item.innerHTML = `
                    <div class="col-bar-track">
                        <div class="col-bar-fill" style="--bar-h: ${b.pct}%;"></div>
                    </div>
                    <span class="col-bar-lbl">${b.lbl}</span>
                `;
                const activate = (playSound) => {
                    activeBarIdx = idx;
                    colGrid.querySelectorAll('.col-bar-item').forEach((el) => el.classList.remove('active'));
                    item.classList.add('active');
                    if (colTooltip) colTooltip.textContent = b.tip;
                    if (playSound) SFX.play('tap');
                };
                item.addEventListener('mouseenter', () => activate(false));
                item.addEventListener('click', () => activate(true));
                colGrid.appendChild(item);
            });
            const defBar = data.bars[activeBarIdx] || data.bars[0];
            if (colTooltip && defBar) colTooltip.textContent = defBar.tip;
        };

        colTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                activeBarIdx = 4;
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
        let activeSegId = 'emu';

        const highlightSeg = (segId, playSound) => {
            activeSegId = segId || 'emu';
            arcs.forEach((a) => a.classList.toggle('active', a.getAttribute('data-seg') === activeSegId));
            legends.forEach((l) => {
                const match = l.getAttribute('data-seg') === activeSegId;
                l.classList.toggle('active', match);
                if (match) {
                    if (centerVal) centerVal.textContent = l.getAttribute('data-pct') || '';
                    const lblKey = l.getAttribute('data-lbl-key');
                    const lblText = lblKey && I18N[currentLang] && I18N[currentLang][lblKey]
                        ? I18N[currentLang][lblKey]
                        : (l.getAttribute('data-lbl') || '');
                    if (centerLbl) centerLbl.textContent = lblText;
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

        window.__updateAnalyticsLang = () => {
            renderColumns(currentMode);
            highlightSeg(activeSegId, false);
        };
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
        if (settingsSfxSwitch) {
            settingsSfxSwitch.addEventListener('click', () => {
                if (topSfxBtn) {
                    topSfxBtn.click();
                } else {
                    SFX.toggle();
                    if (typeof window.__syncSettingsSwitches === 'function') window.__syncSettingsSwitches();
                }
            });
        }
        if (settingsLangBtn && topLangBtn) {
            settingsLangBtn.addEventListener('click', () => topLangBtn.click());
        }
    };

    /* ----------------------------------------------------------------------
       10d. Expandable Animated Content Cards + Hero Quick Jump
       ---------------------------------------------------------------------- */
    const initExpandables = () => {
        const cards = Array.from(document.querySelectorAll('[data-expand-card]'));
        const heroBtn = document.getElementById('heroOpenModulesBtn');
        const stack = document.getElementById('cosExpandStack');

        cards.forEach((card) => {
            const trigger = card.querySelector('.cos-expand-trigger');
            if (!trigger) return;
            trigger.addEventListener('click', () => {
                const willOpen = !card.classList.contains('open');
                card.classList.toggle('open', willOpen);
                trigger.setAttribute('aria-expanded', String(willOpen));
                SFX.play(willOpen ? 'tap' : 'back');
                if (willOpen && card.querySelector('#coverflowViewport')) {
                    requestAnimationFrame(() => {
                        if (typeof window.__relayoutCoverflow === 'function') window.__relayoutCoverflow();
                    });
                }
            });
        });

        if (heroBtn && stack) {
            heroBtn.addEventListener('click', () => {
                const firstCard = cards[0];
                if (firstCard && !firstCard.classList.contains('open')) {
                    firstCard.classList.add('open');
                    const t = firstCard.querySelector('.cos-expand-trigger');
                    if (t) t.setAttribute('aria-expanded', 'true');
                    if (typeof window.__relayoutCoverflow === 'function') {
                        requestAnimationFrame(() => window.__relayoutCoverflow());
                    }
                }
                stack.scrollIntoView({ behavior: 'smooth', block: 'start' });
                SFX.play('tap');
            });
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
        document.querySelectorAll('[data-i18n-val]').forEach((el) => {
            const key = el.getAttribute('data-i18n-val');
            if (dict[key] !== undefined) el.value = dict[key];
        });

        const langLabel = document.getElementById('langCode');
        if (langLabel) langLabel.textContent = currentLang === 'es' ? 'EN' : 'ES';

        if (typeof window.__updateConsoleScreenLang === 'function') window.__updateConsoleScreenLang();
        if (typeof window.__updateDockLang === 'function') window.__updateDockLang();
        if (typeof window.__updateAnalyticsLang === 'function') window.__updateAnalyticsLang();
        if (typeof window.__updateAchievementsLang === 'function') window.__updateAchievementsLang();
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

        // BGM Background Music Header Toggle Button
        const bgmBtn = document.getElementById('bgmToggleBtn');
        const syncBgmIcon = (isPlaying) => {
            if (!bgmBtn) return;
            bgmBtn.innerHTML = isPlaying
                ? '<i class="fa-solid fa-music"></i>'
                : '<i class="fa-solid fa-volume-xmark"></i>';
            bgmBtn.classList.toggle('active', isPlaying);
            bgmBtn.setAttribute('aria-pressed', String(isPlaying));
        };
        syncBgmIcon(false);
        if (bgmBtn) {
            bgmBtn.addEventListener('click', () => {
                const isPlaying = SFX.toggleBgm();
                syncBgmIcon(isPlaying);
                SFX.play('tap');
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

    const startApp = () => {
        try { renderCosStickers(); } catch (e) { console.error('Stickers:', e); }
        try { initCosDotGrid(); } catch (e) { console.error('DotGrid:', e); }
        try { initThreeScene(); } catch (e) { console.error('ThreeScene:', e); }
        try { initUI(); } catch (e) { console.error('UI:', e); }
        try { initHandheld3D(); } catch (e) { console.error('Handheld3D:', e); }
        try { init3DCoverflow(); } catch (e) { console.error('Coverflow:', e); }
        try { initCosHub3D(); } catch (e) { console.error('CosHub3D:', e); }
        try { initAchievementsStage(); } catch (e) { console.error('Achievements:', e); }
        try { initDockNavigation(); } catch (e) { console.error('DockNav:', e); }
        try { init2DAnalytics(); } catch (e) { console.error('Analytics:', e); }
        try { initDockViewsInteractive(); } catch (e) { console.error('DockViews:', e); }
        try { initTiltCards(); } catch (e) { console.error('TiltCards:', e); }
        try { initExpandables(); } catch (e) { console.error('Expandables:', e); }
        try { initFAQ(); } catch (e) { console.error('FAQ:', e); }
        try { initLightbox(); } catch (e) { console.error('Lightbox:', e); }
        try { applyLanguage(currentLang); } catch (e) { console.error('Language:', e); }
        if (typeof window.__syncSettingsSwitches === 'function') {
            try { window.__syncSettingsSwitches(); } catch (_) {}
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', startApp);
    } else {
        startApp();
    }
})();
