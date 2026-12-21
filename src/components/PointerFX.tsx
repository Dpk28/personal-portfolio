"use client";

import { useEffect } from "react";

/** Position the light on the glass surface under a mouse or pen. */
export function PointerFX() {
  useEffect(() => {
    const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const move = (event: PointerEvent) => {
      if (!enabled.matches || !(event.target instanceof Element)) return;
      const surface = event.target.closest<HTMLElement>(".glass");
      if (!surface) return;
      const box = surface.getBoundingClientRect();
      surface.style.setProperty("--mx", `${event.clientX - box.left}px`);
      surface.style.setProperty("--my", `${event.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);

  return null;
}
