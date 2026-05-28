"use client";

import * as React from "react";
import { useKushInView } from "./useKushInView";
import { prefersReducedMotion } from "../utils/animations";

export interface UseCountUpOptions {
  from?: number;
  to: number;
  duration?: number;
  decimals?: number;
  trigger?: "mount" | "scroll";
}

export function useCountUp({
  from = 0,
  to,
  duration = 1.6,
  decimals = 0,
  trigger = "scroll"
}: UseCountUpOptions) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useKushInView(ref, { once: true, threshold: 0.3 });
  const [value, setValue] = React.useState(from);
  const shouldRun = trigger === "mount" || inView;

  React.useEffect(() => {
    if (!shouldRun) return;
    if (prefersReducedMotion()) {
      setValue(to);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const durationMs = duration * 1000;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(from + (to - from) * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [shouldRun, from, to, duration]);

  const formatted = value.toFixed(decimals);
  return { ref, value, formatted };
}
