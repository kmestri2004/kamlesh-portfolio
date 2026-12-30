import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";

const TAU = Math.PI * 2;
const FRAME_MS = 1000 / 60;

/**
 * Lightweight canvas of slow drifting dots with optional faint network-topology
 * connecting lines between nearby particles. Supports either filling a
 * positioned parent or spanning the entire viewport (`fixed`). Pauses when
 * hidden, scales for high-DPI screens, and draws a single static frame when
 * reduced motion is preferred.
 *
 * Adapted from https://ui.devsloka.in/r/floating-dots.json
 */
export function FloatingDots({
  count = 50,
  mobileCount,
  color,
  minRadius = 1,
  maxRadius = 3,
  minSpeed = 0.5,
  maxSpeed = 2,
  connectDistance = 0,
  fixed = false,
  className,
  ...props
}) {
  const canvasRef = useRef(null);
  const fillRef = useRef("currentColor");
  const redrawRef = useRef(() => {});

  // Resolve fill color from explicit prop or inherited text color, re-reading
  // whenever theme attributes change (including after smooth color transitions).
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let settleTimer;
    const update = () => {
      fillRef.current = color ?? getComputedStyle(canvas).color;
      redrawRef.current();
    };

    update();
    if (color) return;

    const observer = new MutationObserver(() => {
      update();
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(update, 300);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"],
    });

    return () => {
      window.clearTimeout(settleTimer);
      observer.disconnect();
    };
  }, [color]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dots = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let inView = true;

    const between = (min, max) => min + Math.random() * (max - min);
    const getTargetCount = (w) =>
      mobileCount != null && w < 640 ? mobileCount : count;

    const makeDot = (w, h, spawnBottom = false) => {
      const speed = between(minSpeed, maxSpeed);
      return {
        x: Math.random() * w,
        y: spawnBottom ? h + 6 : Math.random() * h,
        radius: between(minRadius, maxRadius),
        vx: connectDistance > 0 ? between(-0.15, 0.15) : 0,
        vy: -speed,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const fill = fillRef.current;

      // Subtle network-topology connecting lines between nearby particles
      if (connectDistance > 0 && width >= 480) {
        const maxDistSq = connectDistance * connectDistance;
        ctx.strokeStyle = fill;
        ctx.lineWidth = 0.85;
        for (let i = 0; i < dots.length; i++) {
          const a = dots[i];
          for (let j = i + 1; j < dots.length; j++) {
            const b = dots[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < maxDistSq) {
              const alpha = (1 - Math.sqrt(distSq) / connectDistance) * 0.42;
              ctx.globalAlpha = alpha;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      // Particles
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (const dot of dots) {
        ctx.moveTo(dot.x + dot.radius, dot.y);
        ctx.arc(dot.x, dot.y, dot.radius, 0, TAU);
      }
      ctx.fill();
    };

    const tick = (time) => {
      const step = lastTime ? Math.min((time - lastTime) / FRAME_MS, 3) : 1;
      lastTime = time;
      for (const dot of dots) {
        dot.x += dot.vx * step;
        dot.y += dot.vy * step;
        if (dot.x < -dot.radius * 2) dot.x = width + dot.radius;
        else if (dot.x > width + dot.radius * 2) dot.x = -dot.radius;
        if (dot.y < -dot.radius * 2) {
          dot.x = Math.random() * width;
          dot.y = height + dot.radius;
        }
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || !inView || reducedMotion.matches || !width || !height) return;
      lastTime = 0;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      const nextWidth = fixed ? window.innerWidth : parent.clientWidth;
      const nextHeight = fixed ? window.innerHeight : parent.clientHeight;
      if (!nextWidth || !nextHeight) return;

      const target = getTargetCount(nextWidth);
      if (dots.length === 0) {
        for (let i = 0; i < target; i++) {
          dots.push(makeDot(nextWidth, nextHeight));
        }
      } else if (width && height) {
        const scaleX = nextWidth / width;
        const scaleY = nextHeight / height;
        for (const dot of dots) {
          dot.x *= scaleX;
          dot.y *= scaleY;
        }
        while (dots.length < target) dots.push(makeDot(nextWidth, nextHeight));
        if (dots.length > target) dots.length = target;
      }

      width = nextWidth;
      height = nextHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
      start();
    };

    const onMotionPreferenceChange = () => {
      if (reducedMotion.matches) {
        stop();
        draw();
      } else {
        start();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    redrawRef.current = () => {
      if (!frame) draw();
    };

    let resizeObserver;
    if (fixed) {
      resize();
      window.addEventListener("resize", resize, { passive: true });
      document.addEventListener("visibilitychange", onVisibilityChange);
    } else {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(parent);
    }

    const intersectionObserver = fixed
      ? null
      : new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          if (inView) start();
          else stop();
        });
    intersectionObserver?.observe(canvas);

    reducedMotion.addEventListener("change", onMotionPreferenceChange);

    return () => {
      stop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (fixed) {
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", onVisibilityChange);
      }
      reducedMotion.removeEventListener("change", onMotionPreferenceChange);
      redrawRef.current = () => {};
    };
  }, [count, mobileCount, minRadius, maxRadius, minSpeed, maxSpeed, connectDistance, fixed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-slot="floating-dots"
      className={cn(
        "pointer-events-none inset-0 size-full",
        fixed ? "fixed" : "absolute",
        className
      )}
      {...props}
    />
  );
}
