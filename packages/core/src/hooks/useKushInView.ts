"use client";

import * as React from "react";

export interface UseKushInViewOptions {
  threshold?: number;
  once?: boolean;
  rootMargin?: string;
}

export function useKushInView<T extends Element>(
  ref: React.RefObject<T | null>,
  { threshold = 0.2, once = true, rootMargin = "0px" }: UseKushInViewOptions = {}
): boolean {
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, once, rootMargin]);

  return inView;
}
