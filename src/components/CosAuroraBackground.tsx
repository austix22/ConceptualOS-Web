import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../data/content';

interface CosAuroraBackgroundProps {
  theme: ThemeMode;
}

/**
 * CosAuroraBackground — Atmospheric COS Aurora Silk & Architectural Horizon background.
 * Replaces the simple dot grid with flowing translucent Aurora ribbons,
 * soft ambient gradient orbs, and a subtle radial-masked hairline grid.
 */
export function CosAuroraBackground({ theme }: CosAuroraBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = theme === 'dark';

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

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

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

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const t = reducedMotion ? 1800 : now - startTime;
      const step = Math.max(18, Math.round(width / 44));

      // Subtle pointer-reactive Aurora radial spotlight
      const spotX = width * mouseX;
      const spotY = height * mouseY;
      const spotRadius = Math.max(width, height) * 0.36;
      const spotGrad = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, spotRadius);
      if (isDark) {
        spotGrad.addColorStop(0, 'rgba(56, 189, 248, 0.09)');
        spotGrad.addColorStop(0.5, 'rgba(124, 108, 246, 0.04)');
        spotGrad.addColorStop(1, 'rgba(13, 16, 29, 0)');
      } else {
        spotGrad.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
        spotGrad.addColorStop(0.5, 'rgba(124, 108, 246, 0.045)');
        spotGrad.addColorStop(1, 'rgba(242, 244, 248, 0)');
      }
      ctx.fillStyle = spotGrad;
      ctx.fillRect(0, 0, width, height);

      // Flowing COS Aurora silk waves
      for (const r of ribbons) {
        const baseY = height * r.yRatio + (mouseY - 0.5) * 26;
        const grad = ctx.createLinearGradient(0, baseY - r.amp, width, baseY + r.amp);
        grad.addColorStop(0, `rgba(14, 165, 233, ${r.strokeAlpha})`);
        grad.addColorStop(0.5, `rgba(124, 108, 246, ${r.strokeAlpha * 1.05})`);
        grad.addColorStop(1, `rgba(56, 189, 248, ${r.strokeAlpha * 0.85})`);

        const fillGrad = ctx.createLinearGradient(0, baseY - r.amp, 0, height);
        fillGrad.addColorStop(0, `rgba(14, 165, 233, ${r.fillAlpha})`);
        fillGrad.addColorStop(0.35, `rgba(124, 108, 246, ${r.fillAlpha * 0.55})`);
        fillGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');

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

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    rafId = window.requestAnimationFrame(drawFrame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [theme]);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Soft top-left Cyan atmospheric bloom */}
      <div
        className="cos-aurora-drift absolute -top-36 -left-32 w-[620px] h-[520px] rounded-full blur-[110px]"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(14,165,233,0.22) 0%, rgba(14,165,233,0) 70%)'
              : 'radial-gradient(circle, rgba(14,165,233,0.20) 0%, rgba(14,165,233,0) 70%)',
        }}
      />

      {/* Soft top-right Lilac atmospheric bloom */}
      <div
        className="cos-aurora-drift absolute -top-20 -right-28 w-[580px] h-[500px] rounded-full blur-[120px]"
        style={{
          animationDelay: '-3.5s',
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(124,108,246,0.22) 0%, rgba(124,108,246,0) 70%)'
              : 'radial-gradient(circle, rgba(124,108,246,0.16) 0%, rgba(124,108,246,0) 70%)',
        }}
      />

      {/* Subtle architectural hairline horizon grid (no dots), masked smoothly */}
      <div
        className="absolute inset-0 opacity-[0.42] dark:opacity-[0.26]"
        style={{
          backgroundImage:
            theme === 'dark'
              ? 'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 65% at 50% 24%, #000 35%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 85% 65% at 50% 24%, #000 35%, transparent 100%)',
        }}
      />

      {/* Live Flowing Aurora Silk Ribbons Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
