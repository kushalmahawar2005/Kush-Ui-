"use client";

import * as React from "react";

type LenisInstance = {
  raf: (time: number) => void;
  destroy: () => void;
  scrollTo: (target: number | string | HTMLElement, options?: object) => void;
};

export function useSmoothScroll(enabled = true) {
  const lenisRef = React.useRef<LenisInstance | null>(null);

  React.useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: LenisInstance | null = null;
    let rafId = 0;

    void import("lenis").then(({ default: Lenis }) => {
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true
      }) as LenisInstance;
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  return lenisRef;
}
