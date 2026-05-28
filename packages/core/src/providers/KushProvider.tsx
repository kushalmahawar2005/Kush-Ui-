"use client";

import * as React from "react";
import { TooltipProvider } from "../components/Tooltip";
import { ToastProvider } from "../components/Toast";
import { GrainOverlay } from "../components/GrainOverlay";
import { useSmoothScroll } from "../hooks/useSmoothScroll";

export interface KushProviderProps {
  children: React.ReactNode;
  /** Enable Lenis smooth scroll (respects prefers-reduced-motion) */
  smoothScroll?: boolean;
  /** Film grain overlay */
  grain?: boolean;
  grainOpacity?: number;
  /** Custom magnetic cursor dot (subtle) */
  magneticCursor?: boolean;
}

function MagneticCursor({ enabled }: { enabled: boolean }) {
  const dotRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dot = dotRef.current;
    if (!dot) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) *  0.18;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
  <div
      ref={dotRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-kush-accent/50 bg-kush-accent/20 shadow-[0_0_20px_rgba(124,106,255,0.5)] mix-blend-screen"
      style={{ willChange: "transform" }}
    />
  );
}

export function KushProvider({
  children,
  smoothScroll = true,
  grain = true,
  grainOpacity = 0.035,
  magneticCursor = false
}: KushProviderProps) {
  useSmoothScroll(smoothScroll);

  return (
    <TooltipProvider delayDuration={150}>
      <ToastProvider>
        {grain && <GrainOverlay opacity={grainOpacity} />}
        <MagneticCursor enabled={magneticCursor} />
        {children}
      </ToastProvider>
    </TooltipProvider>
  );
}
