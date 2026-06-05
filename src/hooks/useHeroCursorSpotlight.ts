"use client";

import { useEffect, useRef } from "react";

/** Lower = smoother, more “premium” lag. */
const LERP = 0.085;
const EPS = 0.065;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/** Sets `--x` / `--y` (percent) on the hero for cursor vignette + ambient spotlight layers. */
export function useHeroCursorSpotlight(disabled: boolean) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;

    const target = { x: 50, y: 50 };
    const current = { x: 50, y: 50 };
    let rafId = 0;

    const applyVars = () => {
      el.style.setProperty("--x", `${current.x}%`);
      el.style.setProperty("--y", `${current.y}%`);
    };

    const tick = () => {
      current.x = lerp(current.x, target.x, LERP);
      current.y = lerp(current.y, target.y, LERP);
      applyVars();

      const dist = Math.hypot(target.x - current.x, target.y - current.y);
      if (dist > EPS) {
        rafId = requestAnimationFrame(tick);
      } else {
        current.x = target.x;
        current.y = target.y;
        applyVars();
        rafId = 0;
      }
    };

    const kick = () => {
      if (rafId === 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const setFromEvent = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      target.x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
      target.y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
      kick();
    };

    const onPointerMove = (e: PointerEvent) => {
      setFromEvent(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      target.x = 50;
      target.y = 50;
      kick();
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  return ref;
}
