"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/components/ui/useMediaQuery";

// Tune the effect here.
const SPIDERS = 2;
const LEGS = 8; // footholds each spider can hold at once
const STRANDS = 7; // silk threads per leg
const REACH = 130;
const SPACING = 68; // average gap between footholds, in px
const BODY = 9;
const COLOR = "221, 214, 254";

type Point = { x: number; y: number };

type Spider = Point & {
  phase: number;
  /** Foothold index -> how far the leg has stretched towards it (0 to 1). */
  grips: Map<number, number>;
};

const createFootholds = (width: number, height: number): Point[] => {
  const points: Point[] = [];
  for (let x = 0; x < width; x += SPACING) {
    for (let y = 0; y < height; y += SPACING) {
      points.push({ x: x + Math.random() * SPACING, y: y + Math.random() * SPACING });
    }
  }
  return points;
};

/** A thread that sways in the middle and stays pinned at both ends. */
function traceStrand(ctx: CanvasRenderingContext2D, from: Point, to: Point, time: number, phase: number) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  if (length < 1) return;
  const steps = Math.min(22, Math.ceil(length / 7));
  ctx.moveTo(from.x, from.y);
  for (let i = 1; i <= steps; i++) {
    const s = i / steps;
    const sway =
      Math.sin(Math.PI * s) *
      (Math.sin(s * 9 + phase + time * 3) * 2.2 + Math.sin(s * 23 - phase - time * 5));
    ctx.lineTo(from.x + dx * s - (dy / length) * sway, from.y + dy * s + (dx / length) * sway);
  }
}

function dot(ctx: CanvasRenderingContext2D, at: Point, radius: number, alpha: number) {
  ctx.fillStyle = `rgba(${COLOR}, ${alpha})`;
  ctx.beginPath();
  ctx.arc(at.x, at.y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawSpider(
  ctx: CanvasRenderingContext2D,
  spider: Spider,
  footholds: Point[],
  time: number,
  dt: number,
) {
  const nearest = footholds
    .map((point, index) => ({ index, distance: Math.hypot(point.x - spider.x, point.y - spider.y) }))
    .filter((item) => item.distance < REACH * 1.8)
    .sort((a, b) => a.distance - b.distance);

  const wanted = new Set(
    nearest.slice(0, LEGS).filter((item) => item.distance < REACH).map((item) => item.index),
  );
  for (const item of nearest) {
    if (!wanted.has(item.index)) dot(ctx, footholds[item.index], 1, 0.22);
  }
  for (const index of wanted) {
    if (!spider.grips.has(index)) spider.grips.set(index, 0);
  }

  for (const [index, progress] of spider.grips) {
    const next = Math.max(0, Math.min(1, progress + (wanted.has(index) ? dt : -dt) * 5));
    const foot = footholds[index];
    if (!foot || (next === 0 && !wanted.has(index))) {
      spider.grips.delete(index);
      continue;
    }
    spider.grips.set(index, next);

    const stretch = next * next * (3 - 2 * next);
    const heading = Math.atan2(foot.y - spider.y, foot.x - spider.x);
    ctx.strokeStyle = `rgba(${COLOR}, ${0.12 + 0.2 * stretch})`;
    ctx.beginPath();
    for (let i = 0; i < STRANDS; i++) {
      // Hips fan out around the side of the body facing the foothold.
      const angle = heading + (i / (STRANDS - 1) - 0.5) * 2.4;
      const hip = { x: spider.x + Math.cos(angle) * BODY, y: spider.y + Math.sin(angle) * BODY };
      const tip = { x: hip.x + (foot.x - hip.x) * stretch, y: hip.y + (foot.y - hip.y) * stretch };
      traceStrand(ctx, hip, tip, time, spider.phase + index + i * 1.7);
    }
    ctx.stroke();
    dot(ctx, foot, 1 + 1.6 * stretch, 0.25 + 0.6 * stretch);
  }

  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2 + time * 0.6;
    dot(ctx, { x: spider.x + Math.cos(angle) * BODY, y: spider.y + Math.sin(angle) * BODY }, 1.6, 0.9);
  }
}

/** Silk spiders that scuttle after the mouse or an active touch. */
export function CustomCursor() {
  const enabled = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let footholds: Point[] = [];
    let spiders: Spider[] = [];
    const pointer = { x: 0, y: 0 };
    let touchId: number | null = null;
    let inside = false;
    let opacity = 0;
    let frame = 0;
    let last = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth: width, clientHeight: height } = canvas;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      footholds = createFootholds(width, height);
      spiders.forEach((spider) => spider.grips.clear());
    };

    const render = (now: number) => {
      const time = now / 1000;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      opacity = Math.max(0, Math.min(1, opacity + (inside ? dt : -dt) * 3));
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      if (opacity === 0 && !inside) {
        frame = 0;
        return;
      }

      ctx.globalAlpha = opacity;
      ctx.lineWidth = 0.8;
      for (const spider of spiders) {
        // Each spider roams its own small loop around the pointer.
        const targetX = pointer.x + Math.cos(time * 0.9 + spider.phase) * 55;
        const targetY = pointer.y + Math.sin(time * 1.3 + spider.phase) * 45;
        const ease = 1 - Math.exp(-dt * 6);
        spider.x += (targetX - spider.x) * ease;
        spider.y += (targetY - spider.y) * ease;
        drawSpider(ctx, spider, footholds, time, dt);
      }
      frame = requestAnimationFrame(render);
    };

    const follow = (event: Point) => {
      pointer.x = event.x;
      pointer.y = event.y;
      inside = true;
      if (!spiders.length) {
        const offset = touchId === null ? 160 : 24;
        spiders = Array.from({ length: SPIDERS }, (_, i) => ({
          x: pointer.x + (i ? offset : -offset),
          y: pointer.y + (touchId === null ? 120 : 0),
          phase: (i / SPIDERS) * Math.PI * 2,
          grips: new Map(),
        }));
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(render);
      }
    };
    const move = (event: PointerEvent) => {
      if (touchId !== null || event.pointerType === "touch") return;
      follow({ x: event.clientX, y: event.clientY });
    };
    const leave = (event: PointerEvent) => {
      if (touchId !== null || event.pointerType === "touch") return;
      inside = false;
    };

    // Passive touch events keep tracking the finger during native scrolling.
    const startTouch = (event: TouchEvent) => {
      const touch = event.changedTouches.item(0);
      if (touchId !== null || !touch) return;
      touchId = touch.identifier;
      spiders = [];
      follow({ x: touch.clientX, y: touch.clientY });
    };
    const moveTouch = (event: TouchEvent) => {
      if (touchId === null) return;
      const touch = Array.from(event.changedTouches).find((item) => item.identifier === touchId);
      if (touch) follow({ x: touch.clientX, y: touch.clientY });
    };
    const endTouch = (event: TouchEvent) => {
      if (!Array.from(event.changedTouches).some((touch) => touch.identifier === touchId)) return;
      touchId = null;
      inside = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    const touchOptions = { capture: true, passive: true };
    window.addEventListener("touchstart", startTouch, touchOptions);
    window.addEventListener("touchmove", moveTouch, touchOptions);
    window.addEventListener("touchend", endTouch, touchOptions);
    window.addEventListener("touchcancel", endTouch, touchOptions);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("touchstart", startTouch, touchOptions);
      window.removeEventListener("touchmove", moveTouch, touchOptions);
      window.removeEventListener("touchend", endTouch, touchOptions);
      window.removeEventListener("touchcancel", endTouch, touchOptions);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full mix-blend-screen print:hidden"
    />
  );
}
