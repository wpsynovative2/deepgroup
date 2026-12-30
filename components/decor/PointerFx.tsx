"use client";

import { useEffect } from "react";

/** One pointer listener for the whole site: feeds the tilt and glow of `.fx-card` elements. */
export function PointerFx() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let card: HTMLElement | null = null;
    const reset = () => {
      card?.style.removeProperty("--rx");
      card?.style.removeProperty("--ry");
    };
    const move = (e: PointerEvent) => {
      const next = (e.target as Element).closest?.<HTMLElement>(".fx-card") ?? null;
      if (next !== card) reset();
      card = next;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      reset();
    };
  }, []);

  return null;
}
