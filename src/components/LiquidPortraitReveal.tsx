import { useEffect, useRef } from 'react';

interface Splat {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  age: number;
  life: number;
  seed: number;
}

interface LiquidPortraitRevealProps {
  baseSrc: string;
  baseAlt: string;
  hoverSrc: string;
  hoverAlt: string;
  mobileRevealed?: boolean;
}

/**
 * Liquid / Gooey Hover Mask Reveal inspired by hov-mask.learnframer.site:
 * - Default state shows the base portrait (suit)
 * - Pointer movement spawns velocity-driven fluid splats that drift, curl,
 *   merge organically via blur+contrast metaball matting, and shrink smoothly
 * - Composites the alternate portrait (futuristic helmet) inside the liquid mask
 */
export function LiquidPortraitReveal({
  baseSrc,
  baseAlt,
  hoverSrc,
  hoverAlt,
  mobileRevealed = false,
}: LiquidPortraitRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoverImgRef = useRef<HTMLImageElement | null>(null);

  const splatsRef = useRef<Splat[]>([]);
  const pointerRef = useRef({
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    active: false,
  });
  const mobileRevealedRef = useRef(mobileRevealed);

  useEffect(() => {
    mobileRevealedRef.current = mobileRevealed;
    if (mobileRevealed && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      // Spawn a central liquid burst for mobile toggle
      const cx = rect.width * 0.5;
      const cy = rect.height * 0.38;
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        splatsRef.current.push({
          x: cx + Math.cos(angle) * 24,
          y: cy + Math.sin(angle) * 24,
          vx: Math.cos(angle) * 1.4,
          vy: Math.sin(angle) * 1.4,
          radius: 95,
          maxRadius: 115,
          age: 0,
          life: 1.6,
          seed: Math.random() * 100,
        });
      }
    }
  }, [mobileRevealed]);

  useEffect(() => {
    const img = new Image();
    img.src = hoverSrc;
    img.onload = () => {
      hoverImgRef.current = img;
    };
  }, [hoverSrc]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!maskCanvasRef.current) {
      maskCanvasRef.current = document.createElement('canvas');
    }
    const maskCanvas = maskCanvasRef.current;
    const maskCtx = maskCanvas.getContext('2d');
    if (!maskCtx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      maskCanvas.width = Math.round(width * dpr);
      maskCanvas.height = Math.round(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.clearRect(0, 0, width, height);
      maskCtx.clearRect(0, 0, width, height);

      // Keep a sustained central liquid pool when mobile toggle is active
      if (mobileRevealedRef.current) {
        splatsRef.current.push({
          x: width * 0.5 + Math.cos(t * 2.2) * 18,
          y: height * 0.36 + Math.sin(t * 2.5) * 18,
          vx: 0,
          vy: 0,
          radius: 130,
          maxRadius: 135,
          age: 0,
          life: 0.45,
          seed: t,
        });
      }

      // Update & draw fluid splats onto the offscreen mask canvas
      const splats = splatsRef.current;
      maskCtx.save();
      maskCtx.filter = prefersReducedMotion ? 'blur(12px)' : 'blur(20px)';

      for (let i = splats.length - 1; i >= 0; i--) {
        const s = splats[i];
        s.age += dt;
        if (s.age >= s.life) {
          splats.splice(i, 1);
          continue;
        }

        // Velocity dissipation + subtle organic curl
        const curlX = Math.sin(t * 4.5 + s.seed) * 14 * dt;
        const curlY = Math.cos(t * 4.2 + s.seed) * 14 * dt;
        s.x += s.vx * dt * 60 + curlX;
        s.y += s.vy * dt * 60 + curlY;
        s.vx *= 0.94;
        s.vy *= 0.94;

        // Smooth grow-in and shrink-out curve
        const progress = s.age / s.life;
        const envelope =
          progress < 0.15
            ? progress / 0.15
            : Math.pow(1 - (progress - 0.15) / 0.85, 1.35);
        const r = Math.max(0.5, s.maxRadius * envelope);

        const grad = maskCtx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.58, 'rgba(255, 255, 255, 0.95)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        maskCtx.fillStyle = grad;
        maskCtx.beginPath();
        maskCtx.arc(s.x, s.y, r, 0, Math.PI * 2);
        maskCtx.fill();
      }
      maskCtx.restore();

      // Composite the futuristic helmet portrait inside the liquid mask
      const hoverImg = hoverImgRef.current;
      if (hoverImg && splats.length > 0) {
        ctx.save();
        ctx.drawImage(maskCanvas, 0, 0, width, height);
        ctx.globalCompositeOperation = 'source-in';

        // Match object-contain object-bottom scaling
        const imgAspect = hoverImg.naturalWidth / hoverImg.naturalHeight;
        const boxAspect = width / height;
        let drawW = width;
        let drawH = height;
        let drawX = 0;
        let drawY = 0;

        if (imgAspect > boxAspect) {
          drawW = width;
          drawH = width / imgAspect;
          drawY = height - drawH;
        } else {
          drawH = height;
          drawW = height * imgAspect;
          drawX = (width - drawW) / 2;
        }

        ctx.drawImage(hoverImg, drawX, drawY, drawW, drawH);
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const spawnSplat = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const p = pointerRef.current;
    const dx = p.active ? x - p.prevX : 0;
    const dy = p.active ? y - p.prevY : 0;

    p.prevX = x;
    p.prevY = y;
    p.x = x;
    p.y = y;
    p.active = true;

    const speed = Math.min(18, Math.hypot(dx, dy));
    const baseRadius = rect.width < 480 ? 78 : 105;
    const maxRadius = baseRadius + speed * 2.2;

    // Interpolate along fast pointer strokes so the liquid trail stays continuous
    const steps = Math.max(1, Math.min(4, Math.ceil(speed / 18)));
    for (let i = 0; i < steps; i++) {
      const t = (i + 1) / steps;
      splatsRef.current.push({
        x: x - dx * (1 - t),
        y: y - dy * (1 - t),
        vx: dx * 0.14,
        vy: dy * 0.14,
        radius: maxRadius * 0.7,
        maxRadius,
        age: 0,
        life: 0.95,
        seed: Math.random() * 100,
      });
    }

    // Cap splat count for steady 60fps
    if (splatsRef.current.length > 55) {
      splatsRef.current.splice(0, splatsRef.current.length - 55);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => spawnSplat(e.clientX, e.clientY)}
      onPointerEnter={(e) => {
        pointerRef.current.active = false;
        spawnSplat(e.clientX, e.clientY);
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      onTouchStart={(e) => {
        if (e.touches.length > 0) {
          pointerRef.current.active = false;
          spawnSplat(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchMove={(e) => {
        if (e.touches.length > 0) {
          spawnSplat(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      className="relative w-full max-w-[440px] sm:max-w-[520px] lg:max-w-[580px] aspect-[1024/897] select-none cursor-crosshair touch-none [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
    >
      {/* Base Layer: Professional Suit Portrait (always shown by default) */}
      <img
        src={baseSrc}
        alt={baseAlt}
        draggable={false}
        className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none select-none"
      />

      {/* Hidden accessible alt image reference */}
      <img src={hoverSrc} alt={hoverAlt} className="sr-only" />

      {/* Liquid Mask Canvas Overlay revealing futuristic portrait */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
