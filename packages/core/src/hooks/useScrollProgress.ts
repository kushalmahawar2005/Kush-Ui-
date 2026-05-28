"use client";

import * as React from "react";

export function useScrollProgress(ref?: React.RefObject<HTMLElement | null>): number {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const el = ref?.current;

    const update = () => {
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const scrolled = window.innerHeight - rect.top;
        setProgress(Math.min(1, Math.max(0, scrolled / total)));
      } else {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? doc.scrollTop / max : 0);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);

  return progress;
}
