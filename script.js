/* ==========================================================================
   Conceptual OS | COS Launcher - Official Portal Engine
   Dynamic Canvas Background, Sound Effects, Light/Dark Theme Slider,
   Color Palettes, BGM Player & Floating Dock Navigation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 0. High-Performance Web Audio SFX Engine (Zero-Latency, Instant Preload & Fallback)
    const SFX = (() => {
        let audioCtx = null;
        const soundBuffers = {};
        const audioElements = {};
        const soundSources = {
            click_1: 'm4a/click_1.m4a',
            click_2: 'm4a/click_2.m4a',
            juegoabrir: 'm4a/juegoabrir.mp3'
        };

        const getAudioContext = () => {
            if (!audioCtx) {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (AudioContextClass) {
                    audioCtx = new AudioContextClass();
                }
            }
            if (audioCtx && audioCtx.state === 'suspended') {
                audioCtx.resume().catch(() => {});
            }
            return audioCtx;
        };

        const loadSoundBuffer = async (name, url) => {
            try {
                const response = await fetch(url);
                const arrayBuffer = await response.arrayBuffer();
                const ctx = getAudioContext();
                if (ctx) {
                    ctx.decodeAudioData(arrayBuffer, (decoded) => {
                        soundBuffers[name] = decoded;
                    }, () => {});
                }
            } catch (err) {}
        };

        const initAudioElements = () => {
            Object.keys(soundSources).forEach(key => {
                const el = document.getElementById(key === 'click_1' ? 'sfxClick1' : (key === 'click_2' ? 'sfxClick2' : 'sfxJuegoAbrir')) || new Audio(soundSources[key]);
                el.preload = 'auto';
                el.load();
                audioElements[key] = el;
                loadSoundBuffer(key, soundSources[key]);
            });
        };

        initAudioElements();

        const unlockAudio = () => {
            getAudioContext();
            ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(evt => {
                window.removeEventListener(evt, unlockAudio, true);
            });
        };
        ['pointerdown', 'touchstart', 'mousedown', 'keydown'].forEach(evt => {
            window.addEventListener(evt, unlockAudio, { capture: true, once: true });
        });

        const play = (name, volume = 0.85) => {
            const ctx = getAudioContext();
            if (ctx && soundBuffers[name]) {
                try {
                    const source = ctx.createBufferSource();
                    const gainNode = ctx.createGain();
                    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
                    source.buffer = soundBuffers[name];
                    source.connect(gainNode);
                    gainNode.connect(ctx.destination);
                    source.start(0);
                    return;
                } catch (e) {}
            }

            try {
                const baseEl = audioElements[name] || document.getElementById(name === 'click_1' ? 'sfxClick1' : (name === 'click_2' ? 'sfxClick2' : 'sfxJuegoAbrir'));
                if (baseEl) {
                    const clone = baseEl.cloneNode(true);
                    clone.volume = volume;
                    const p = clone.play();
                    if (p && typeof p.catch === 'function') {
                        p.catch(() => {});
                    }
                }
            } catch (err) {}
        };

        let lastJuegoAbrirTime = 0;

        return {
            click1: (vol = 0.85) => {
                if (Date.now() - lastJuegoAbrirTime < 350) return;
                play('click_1', vol);
            },
            click2: (vol = 0.85) => play('click_2', vol),
            juegoAbrir: (vol = 0.9) => {
                lastJuegoAbrirTime = Date.now();
                play('juegoabrir', vol);
            },
            getLastJuegoAbrirTime: () => lastJuegoAbrirTime,
            unlock: unlockAudio
        };
    })();

    window.SFX = SFX;

    // Tactile Click Listener on Interactive Elements
    const interactiveSelector = [
        'a', 'button', '[role="button"]', '.dock-iisu-btn', '.btn', '.nav-item-pill', '.btn-pill', '.color-dot'
    ].join(',');

    document.addEventListener('click', (e) => {
        const target = e.target.closest(interactiveSelector);
        if (target) {
            SFX.click1();
        }
    }, { capture: true, passive: true });

    // 1. Dynamic Canvas Background (Moving Diagonal Glowing Dots & Mosaic Grid)
    const initCanvasBackground = () => {
        let canvas = document.getElementById('canvasDiagonalDots');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'canvasDiagonalDots';
            document.body.prepend(canvas);
        }
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let bgMode = localStorage.getItem('cos_bg_mode') || 'dots';
        let mosaicAngle = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        const dots = Array.from({ length: 95 }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.35 + 0.25, // Diagonal movement
            vy: (Math.random() - 0.5) * 0.35 - 0.25,
            alpha: Math.random() * 0.5 + 0.25
        }));

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const isLight = document.body.classList.contains('light-mode');
            const particleColor = isLight ? 'rgba(124, 58, 237, ' : 'rgba(0, 230, 118, ';

            if (bgMode === 'dots') {
                for (let i = 0; i < dots.length; i++) {
                    const d = dots[i];
                    d.x += d.vx;
                    d.y += d.vy;

                    if (d.x < 0) d.x = canvas.width;
                    if (d.x > canvas.width) d.x = 0;
                    if (d.y < 0) d.y = canvas.height;
                    if (d.y > canvas.height) d.y = 0;

                    ctx.beginPath();
                    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
                    ctx.fillStyle = particleColor + d.alpha + ')';
                    ctx.fill();

                    for (let j = i + 1; j < dots.length; j++) {
                        const d2 = dots[j];
                        const dist = Math.hypot(d.x - d2.x, d.y - d2.y);
                        if (dist < 110) {
                            ctx.beginPath();
                            ctx.moveTo(d.x, d.y);
                            ctx.lineTo(d2.x, d2.y);
                            ctx.strokeStyle = particleColor + ((1 - dist / 110) * 0.12) + ')';
                            ctx.lineWidth = 0.8;
                            ctx.stroke();
                        }
                    }
                }
            } else {
                mosaicAngle += 0.002;
                const size = 64;
                const cols = Math.ceil(canvas.width / size) + 2;
                const rows = Math.ceil(canvas.height / size) + 2;

                ctx.save();
                ctx.translate(canvas.width / 2, canvas.height / 2);
                ctx.rotate(Math.sin(mosaicAngle) * 0.04);
                ctx.translate(-canvas.width / 2, -canvas.height / 2);

                for (let r = -1; r < rows; r++) {
                    for (let c = -1; c < cols; c++) {
                        const x = c * size;
                        const y = r * size;
                        const phase = (c + r) * 0.3 + mosaicAngle;
                        const alpha = 0.03 + Math.sin(phase) * 0.02;

                        ctx.strokeStyle = particleColor + alpha + ')';
                        ctx.lineWidth = 1;
                        ctx.strokeRect(x, y, size, size);

                        if ((c + r) % 2 === 0) {
                            ctx.beginPath();
                            ctx.moveTo(x, y);
                            ctx.lineTo(x + size, y + size);
                            ctx.strokeStyle = particleColor + (alpha * 0.8) + ')';
                            ctx.stroke();
                        }
                    }
                }
                ctx.restore();
            }

            requestAnimationFrame(render);
        };
        render();

        window.toggleBgMode = () => {
            bgMode = bgMode === 'dots' ? 'mosaic' : 'dots';
            localStorage.setItem('cos_bg_mode', bgMode);
            const btn = document.getElementById('bgToggleBtn');
            if (btn) btn.innerHTML = bgMode === 'dots' ? '⠶ Fondo: Puntos' : '▚ Fondo: Mosaico';
            if (window.SFX) window.SFX.click1();
        };
    };

    // 2. Light / Dark Theme Slider Toggle
    window.toggleLightDarkMode = () => {
        const isLight = document.body.classList.toggle('light-mode');
        localStorage.setItem('cos_light_mode', isLight ? 'true' : 'false');
        if (window.SFX) window.SFX.click1();
    };

    if (localStorage.getItem('cos_light_mode') === 'true') {
        document.body.classList.add('light-mode');
        const slider = document.getElementById('themeModeToggle');
        if (slider) slider.checked = true;
    }

    // 3. Real-Time Color Theme Picker
    const themePalettes = {
        mint: { primary: '#00E676', secondary: '#10B981', glow: 'rgba(0, 230, 118, 0.35)' },
        cyan: { primary: '#00E5FF', secondary: '#0284C7', glow: 'rgba(0, 229, 255, 0.35)' },
        violet: { primary: '#818CF8', secondary: '#A78BFA', glow: 'rgba(129, 140, 248, 0.35)' },
        crimson: { primary: '#FF3D00', secondary: '#F43F5E', glow: 'rgba(255, 61, 0, 0.35)' },
        gold: { primary: '#FFD600', secondary: '#F59E0B', glow: 'rgba(255, 214, 0, 0.35)' }
    };

    window.setTheme = (key) => {
        const p = themePalettes[key] || themePalettes.mint;
        document.documentElement.style.setProperty('--accent-primary', p.primary);
        document.documentElement.style.setProperty('--moondust-purple', p.primary);
        document.documentElement.style.setProperty('--border-focused', p.primary);
        document.documentElement.style.setProperty('--accent-glow', p.glow);

        document.querySelectorAll('.color-dot').forEach(dot => {
            dot.classList.toggle('active', dot.dataset.theme === key);
        });
        if (window.SFX) window.SFX.click1();
    };

    // 4. BGM Ambient Player
    let isBgmActive = false;
    let bgmAudio = null;

    window.toggleBGM = () => {
        const bgmBtn = document.getElementById('bgmBtn');
        if (!bgmAudio) {
            bgmAudio = new Audio('m4a/juegoabrir.mp3');
            bgmAudio.loop = true;
            bgmAudio.volume = 0.35;
        }

        if (isBgmActive) {
            bgmAudio.pause();
            isBgmActive = false;
            if (bgmBtn) bgmBtn.innerHTML = '▶ BGM Ambient';
        } else {
            bgmAudio.play().catch(() => {});
            isBgmActive = true;
            if (bgmBtn) bgmBtn.innerHTML = '⏸ BGM Playing';
        }
        if (window.SFX) window.SFX.click1();
    };

    // 5. Update Active Dock Icon based on Page Location
    const updateActiveDock = () => {
        const path = window.location.pathname.toLowerCase();
        document.querySelectorAll('.dock-iisu-btn').forEach(btn => {
            const href = (btn.getAttribute('href') || '').toLowerCase();
            const isActive = (path.endsWith(href) || (href === 'index.html' && (path.endsWith('/') || path.endsWith('/index.html'))));
            btn.classList.toggle('active', isActive);
        });
    };

    initCanvasBackground();
    updateActiveDock();
});
