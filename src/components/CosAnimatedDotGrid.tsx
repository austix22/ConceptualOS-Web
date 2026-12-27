import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../data/content';

interface CosAnimatedDotGridProps {
  theme: ThemeMode;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * CosAnimatedDotGrid — Official Aurora Wave dot grid canvas.
 * Diagonal luminous wave (Cyan #0EA5E9 top-left -> Lilac #7C6CF6 bottom-right)
 * running on a 6.2s smoothstep cycle, respecting prefers-reduced-motion.
 */
export function CosAnimatedDotGrid({ theme }: CosAnimatedDotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = theme === 'dark';

    const CYCLE_MS = 6200;
    const SPACING = 28;
    const BASE_RADIUS = 1.45;
    const WAVE_EXTRA_RADIUS = 1.25;
    const POINTER_RADIUS = 155;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const startTime = performance.now();

    // Smooth cursor-reactive Aurora glow (disabled under reducedMotion)
    let targetMouseX = -9999;
    let targetMouseY = -9999;
    let mouseX = -9999;
    let mouseY = -9999;
    let mouseStrength = 0;
    let targetMouseStrength = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType === 'touch') return;
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
      if (mouseX < -1000) {
        mouseX = e.clientX;
        mouseY = e.clientY;
      }
      targetMouseStrength = 1;
    };

    const onPointerLeave = () => {
      targetMouseStrength = 0;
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

    const drawFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle pointer inertia
      mouseX += (targetMouseX - mouseX) * 0.14;
      mouseY += (targetMouseY - mouseY) * 0.14;
      mouseStrength += (targetMouseStrength - mouseStrength) * 0.1;

      const elapsed = reducedMotion ? 0.35 : ((now - startTime) % CYCLE_MS) / CYCLE_MS;
      // Sweep position from -0.35 to 1.35 across the diagonal
      const waveCenter = -0.35 + elapsed * 1.7;
      const waveBand = 0.26;

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width % SPACING) / 2;
      const offsetY = (height % SPACING) / 2;

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * SPACING;
        const ny = height > 0 ? y / height : 0;

        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * SPACING;
          const nx = width > 0 ? x / width : 0;

          // Diagonal coordinate 0 (top-left) -> 1 (bottom-right)
          const diag = (nx + ny) * 0.5;
          const dist = Math.abs(diag - waveCenter);
          const waveIntensity = 1 - smoothstep(0, waveBand, dist);

          // Cursor-reactive luminous proximity boost
          let pointerBoost = 0;
          if (mouseStrength > 0.01) {
            const dx = x - mouseX;
            const dy = y - mouseY;
            const distSq = dx * dx + dy * dy;
            if (distSq < POINTER_RADIUS * POINTER_RADIUS) {
              const pDist = Math.sqrt(distSq) / POINTER_RADIUS;
              pointerBoost = (1 - smoothstep(0, 1, pDist)) * mouseStrength * 0.85;
            }
          }

          const intensity = Math.min(1, Math.max(waveIntensity, pointerBoost));

          // Blend Cyan (#0EA5E9: 14,165,233) -> Lilac (#7C6CF6: 124,108,246) along diagonal
          const colorMix = smoothstep(0.15, 0.85, diag);
          const accentR = Math.round(14 + (124 - 14) * colorMix);
          const accentG = Math.round(165 + (108 - 165) * colorMix);
          const accentB = Math.round(233 + (246 - 233) * colorMix);

          if (intensity > 0.02) {
            const radius = BASE_RADIUS + WAVE_EXTRA_RADIUS * intensity;
            const alpha = isDark
              ? 0.16 + 0.54 * intensity
              : 0.22 + 0.38 * intensity;
            ctx.fillStyle = `rgba(${accentR}, ${accentG}, ${accentB}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = isDark
              ? 'rgba(148, 163, 184, 0.14)'
              : 'rgba(148, 163, 184, 0.34)';
            ctx.beginPath();
            ctx.arc(x, y, BASE_RADIUS, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    rafId = window.requestAnimationFrame(drawFrame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
