import { useEffect, useRef, useCallback } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionTemplate,
  animate,
  useReducedMotion,
} from 'framer-motion';

export interface InteractiveGradientProps {
  colors?: {
    color1?: string;
    color2?: string;
    color3?: string;
  };
  backgroundColor?: string;
  loopDuration?: number;
  orbitRadius?: number;
  followStrength?: number;
  blur?: number;
  brightness?: number;
  radius?: number | string;
  hoverReturn?: 'Instant' | 'Smooth' | 'Distance';
  hoverOverscan?: number;
  hoverEnterSmoothing?: boolean;
  hoverEnterDuration?: number;
  globalTrack?: boolean;
  className?: string;
}

/**
 * Ported from Framer InteractiveGradient:
 * - 3 overlapped radial gradients blended together
 * - Two orbital lobes looping continuously at 120° phase offset
 * - Primary lobe spring-follows pointer with overscan & smooth return
 * - Respects prefers-reduced-motion
 */
export function InteractiveGradient({
  colors = {
    color1: '#31EC56',
    color2: '#EF036C',
    color3: '#EE72F8',
  },
  backgroundColor = '#FFFFFF',
  loopDuration = 16,
  orbitRadius = 28,
  followStrength = 0.35,
  blur = 60,
  brightness = 1,
  radius = 0,
  hoverReturn = 'Smooth',
  hoverOverscan = 12,
  hoverEnterSmoothing = false,
  hoverEnterDuration = 0.2,
  globalTrack = false,
  className = '',
}: InteractiveGradientProps) {
  const reduce = useReducedMotion();

  const color1 = colors.color1 ?? '#31EC56';
  const color2 = colors.color2 ?? '#EF036C';
  const color3 = colors.color3 ?? '#EE72F8';

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);

  const pX = useSpring(pointerX, { stiffness: 200, damping: 28, mass: 0.8 });
  const pY = useSpring(pointerY, { stiffness: 200, damping: 28, mass: 0.8 });

  const x1 = useTransform(pX, (v) => 50 + (v - 50) * followStrength);
  const y1 = useTransform(pY, (v) => 50 + (v - 50) * followStrength);

  const phase = useMotionValue(0);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(phase, Math.PI * 2, {
      duration: Math.max(0.1, loopDuration),
      ease: 'linear',
      repeat: Infinity,
    });
    return () => controls.stop();
  }, [loopDuration, reduce, phase]);

  const x2 = useTransform(phase, (t) => 50 + Math.cos(t) * orbitRadius);
  const y2 = useTransform(phase, (t) => 50 + Math.sin(t) * orbitRadius);
  const x3 = useTransform(
    phase,
    (t) => 50 + Math.cos(t + (2 * Math.PI) / 3) * orbitRadius
  );
  const y3 = useTransform(
    phase,
    (t) => 50 + Math.sin(t + (2 * Math.PI) / 3) * orbitRadius
  );

  const background = useMotionTemplate`
    radial-gradient(circle at ${x1}% ${y1}%,
      ${color1} 0%,
      ${color1} 22%,
      rgba(255,255,255,0) 60%),
    radial-gradient(circle at ${x2}% ${y2}%,
      ${color2} 0%,
      ${color2} 22%,
      rgba(255,255,255,0) 60%),
    radial-gradient(circle at ${x3}% ${y3}%,
      ${color3} 0%,
      ${color3} 22%,
      rgba(255,255,255,0) 60%)
  `;

  const rectRef = useRef<DOMRect | null>(null);
  const overscanRef = useRef(hoverOverscan);

  useEffect(() => {
    overscanRef.current = hoverOverscan;
  }, [hoverOverscan]);

  const triggerPointerReturn = useCallback(() => {
    const cx = 50;
    const cy = 50;
    if (hoverReturn === 'Instant') {
      pointerX.set(cx);
      pointerY.set(cy);
      return;
    }
    let dur = 0.35;
    if (hoverReturn === 'Distance') {
      const dx = pointerX.get() - cx;
      const dy = pointerY.get() - cy;
      const dist = Math.sqrt(dx * dx + dy * dy) / 100;
      dur = Math.min(0.5, Math.max(0.18, 0.18 + dist * 0.45));
    }
    animate(pointerX, cx, { duration: dur, ease: 'easeOut' });
    animate(pointerY, cy, { duration: dur, ease: 'easeOut' });
  }, [hoverReturn, pointerX, pointerY]);

  const handleGlobalMove = useCallback(
    (e: PointerEvent) => {
      const rect = rectRef.current;
      if (!rect) return;
      const os = Math.max(0, overscanRef.current || 0);
      const inside =
        e.clientX >= rect.left - os &&
        e.clientX <= rect.right + os &&
        e.clientY >= rect.top - os &&
        e.clientY <= rect.bottom + os;
      if (!inside) {
        triggerPointerReturn();
        rectRef.current = null;
        window.removeEventListener('pointermove', handleGlobalMove);
        return;
      }
      const nx = ((e.clientX - rect.left) / rect.width) * 100;
      const ny = ((e.clientY - rect.top) / rect.height) * 100;
      pointerX.set(Math.max(0, Math.min(100, nx)));
      pointerY.set(Math.max(0, Math.min(100, ny)));
    },
    [pointerX, pointerY, triggerPointerReturn]
  );

  const onPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rectRef.current = rect;
    const nx = ((e.clientX - rect.left) / rect.width) * 100;
    const ny = ((e.clientY - rect.top) / rect.height) * 100;
    const clampedX = Math.max(0, Math.min(100, nx));
    const clampedY = Math.max(0, Math.min(100, ny));
    if (hoverEnterSmoothing) {
      animate(pointerX, clampedX, {
        duration: Math.max(0.05, hoverEnterDuration),
        ease: 'easeOut',
      });
      animate(pointerY, clampedY, {
        duration: Math.max(0.05, hoverEnterDuration),
        ease: 'easeOut',
      });
    } else {
      pointerX.set(clampedX);
      pointerY.set(clampedY);
    }
    if ((hoverOverscan || 0) > 0) {
      window.addEventListener('pointermove', handleGlobalMove);
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || (hoverOverscan || 0) > 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    pointerX.set(Math.max(0, Math.min(100, x)));
    pointerY.set(Math.max(0, Math.min(100, y)));
  };

  const onPointerLeave = () => {
    if (reduce || (hoverOverscan || 0) > 0) return;
    triggerPointerReturn();
  };

  useEffect(() => {
    if (!globalTrack || reduce) return;
    const onWindowMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 100;
      const ny = (e.clientY / window.innerHeight) * 100;
      pointerX.set(Math.max(0, Math.min(100, nx)));
      pointerY.set(Math.max(0, Math.min(100, ny)));
    };
    window.addEventListener('pointermove', onWindowMove, { passive: true });
    return () => window.removeEventListener('pointermove', onWindowMove);
  }, [globalTrack, reduce, pointerX, pointerY]);

  useEffect(() => {
    return () => window.removeEventListener('pointermove', handleGlobalMove);
  }, [handleGlobalMove]);

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: radius,
        filter: `blur(${blur}px) brightness(${brightness})`,
        background,
        willChange: 'background',
        overflow: 'hidden',
        backgroundColor,
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerEnter={onPointerEnter}
    />
  );
}
