import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../data/content';

interface CosAuroraBackgroundProps {
  theme: ThemeMode;
  paused?: boolean;
}

/**
 * CosAuroraBackground — Atmospheric COS Dot Grid + Flowing Aurora Silk Waves.
 * Renders a crisp COS dot-grid layer behind the moving Aurora wave lines and ambient blooms.
 */
export function CosAuroraBackground({ theme, paused = false }: CosAuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);
  const redrawRef = useRef<(() => void) | null>(null);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const startTime = performance.now();

    let targetMouseX = 0.5;
    let targetMouseY = 0.4;
    let mouseX = 0.5;
    let mouseY = 0.4;

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType === 'touch' || width === 0 || height === 0) return;
      targetMouseX = e.clientX / width;
      targetMouseY = e.clientY / height;
    };

    const drawFrame = (now: number, scheduleNext = true) => {
      if (width === 0 || height === 0) return;
      const isDark = themeRef.current === 'dark';

      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const t = reducedMotion ? 1800 : now - startTime;
      const step = Math.max(22, Math.round(width / 38));

      // Subtle pointer-reactive Aurora radial spotlight
      const spotX = width * mouseX;
      const spotY = height * mouseY;
      const spotRadius = Math.max(width, height) * 0.36;
      const spotGrad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, spotRadius);
      if (isDark) {
        spotGrad.addColorStop(0, 'rgba(56, 189, 248, 0.08)');
        spotGrad.addColorStop(0.5, 'rgba(124, 108, 246, 0.04)');
        spotGrad.addColorStop(1, 'rgba(16, 18, 22, 0)');
      } else {
        spotGrad.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
        spotGrad.addColorStop(0.5, 'rgba(124, 108, 246, 0.045)');
        spotGrad.addColorStop(1, 'rgba(242, 244, 248, 0)');
      }
      ctx.fillStyle = spotGrad;
      ctx.fillRect(0, 0, width, height);

      const ribbons = [
        {
          yRatio: 0.24,
          amp: 34,
          freq: 0.0022,
          speed: 0.00055,
          phase: 0.0,
          strokeWidth: 1.6,
          fillAlpha: isDark ? 0.065 : 0.055,
          strokeAlpha: isDark ? 0.24 : 0.18,
        },
        {
          yRatio: 0.46,
          amp: 46,
          freq: 0.0017,
          speed: -0.00042,
          phase: 2.1,
          strokeWidth: 1.4,
          fillAlpha: isDark ? 0.05 : 0.045,
          strokeAlpha: isDark ? 0.2 : 0.15,
        },
        {
          yRatio: 0.72,
          amp: 28,
          freq: 0.0026,
          speed: 0.00038,
          phase: 4.3,
          strokeWidth: 1.2,
          fillAlpha: isDark ? 0.045 : 0.04,
          strokeAlpha: isDark ? 0.16 : 0.12,
        },
      ];

      // Flowing COS Aurora silk waves
      for (const r of ribbons) {
        const baseY = height * r.yRatio + (mouseY - 0.5) * 26;
        const grad = ctx.createLinearGradient(0, baseY - r.amp, width, baseY + r.amp);
        grad.addColorStop(0, `rgba(56, 189, 248, ${r.strokeAlpha})`);
        grad.addColorStop(0.45, `rgba(14, 165, 233, ${r.strokeAlpha * 1.02})`);
        grad.addColorStop(1, `rgba(124, 108, 246, ${r.strokeAlpha * 0.95})`);

        const fillGrad = ctx.createLinearGradient(0, baseY - r.amp, 0, height);
        fillGrad.addColorStop(0, `rgba(56, 189, 248, ${r.fillAlpha})`);
        fillGrad.addColorStop(0.4, `rgba(124, 108, 246, ${r.fillAlpha * 0.55})`);
        fillGrad.addColorStop(1, 'rgba(124, 108, 246, 0)');

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const wave =
            Math.sin(x * r.freq + t * r.speed + r.phase) * r.amp +
            Math.cos(x * r.freq * 0.55 - t * r.speed * 0.8 + r.phase) * (r.amp * 0.45);
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = r.strokeWidth;
        ctx.stroke();

        ctx.lineTo(width + step, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fillStyle = fillGrad;
        ctx.fill();
      }

      if (scheduleNext && !reducedMotion && !paused && !document.hidden) {
        rafId = window.requestAnimationFrame((ts) => drawFrame(ts, true));
      }
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      if (nextWidth === width && nextHeight === height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(performance.now(), false);
    };

    redrawRef.current = () => {
      drawFrame(performance.now(), false);
    };

    const onVisibilityChange = () => {
      window.cancelAnimationFrame(rafId);
      if (!document.hidden && !reducedMotion && !paused) {
        rafId = window.requestAnimationFrame((ts) => drawFrame(ts, true));
      }
    };

    resize();
    if (!reducedMotion && !paused && !document.hidden) {
      rafId = window.requestAnimationFrame((ts) => drawFrame(ts, true));
    }
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      redrawRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [paused]);

  useEffect(() => {
    redrawRef.current?.();
  }, [theme]);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Soft top-left Cyan atmospheric bloom (pure radial gradient, no expensive GPU blur pass) */}
      <div
        className="cos-aurora-drift absolute -top-36 -left-32 w-[680px] h-[560px] rounded-full"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(14,165,233,0.16) 0%, rgba(14,165,233,0.06) 42%, rgba(14,165,233,0) 72%)'
              : 'radial-gradient(circle, rgba(14,165,233,0.14) 0%, rgba(14,165,233,0.05) 42%, rgba(14,165,233,0) 72%)',
        }}
      />

      {/* Soft top-right Lilac atmospheric bloom (pure radial gradient, no expensive GPU blur pass) */}
      <div
        className="cos-aurora-drift absolute -top-20 -right-28 w-[640px] h-[540px] rounded-full"
        style={{
          animationDelay: '-3.5s',
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(124,108,246,0.16) 0%, rgba(124,108,246,0.06) 42%, rgba(124,108,246,0) 72%)'
              : 'radial-gradient(circle, rgba(124,108,246,0.12) 0%, rgba(124,108,246,0.04) 42%, rgba(124,108,246,0) 72%)',
        }}
      />

      {/* COS Dot Grid layer sitting behind the moving Aurora wave lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(148, 163, 184, 0.18) 1.35px, transparent 1.75px)'
              : 'radial-gradient(circle, rgba(148, 163, 184, 0.36) 1.35px, transparent 1.75px)',
          backgroundSize: '28px 28px',
          backgroundPosition: '14px 14px',
        }}
      />

      {/* Live Flowing Aurora Silk Ribbons Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
