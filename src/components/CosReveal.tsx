import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'blur-up' | 'divider';

interface CosRevealProps {
  children?: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
  once?: boolean;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reusable scroll-triggered choreography wrapper (compositor-only: transform, opacity, filter).
 * Supports staggered one-by-one reveals via `delay` and automatically respects reduced-motion.
 */
export function CosReveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 620,
  className = '',
  threshold = 0.12,
  once = true,
}: CosRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (visible && once) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -44px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, once, visible]);

  const style: CSSProperties = {
    '--cos-reveal-delay': `${delay}ms`,
    '--cos-reveal-duration': `${duration}ms`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      data-cos-reveal={variant}
      data-visible={visible ? 'true' : 'false'}
      style={style}
      className={`cos-reveal ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Animated scroll-triggered numeric count-up (uses tabular-nums compositor-safe rAF).
 */
export function useAnimatedCounter(target: number, durationMs = 1100) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState<number>(() => (prefersReducedMotion() ? target : 0));
  const [started, setStarted] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (started) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [started, target]);

  useEffect(() => {
    if (!started || prefersReducedMotion()) {
      setValue(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [started, target, durationMs]);

  return { ref, value, started };
}

/**
 * Razor-thin Aurora gradient scroll progress bar anchored to the bottom edge of CosHeader.
 */
export function CosScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 inset-x-0 h-[2.5px] overflow-hidden bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left cos-gradient-bg will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
