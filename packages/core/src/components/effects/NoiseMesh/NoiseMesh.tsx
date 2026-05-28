"use client";

import * as React from "react";
import { cn } from "../../../utils/cn";
import { useMousePosition } from "../../../hooks/useMousePosition";
import { useMotionValueEvent } from "framer-motion";

export interface NoiseMeshProps extends React.HTMLAttributes<HTMLDivElement> {
  colors?: string[];
  speed?: number;
  mouseInfluence?: number;
}

export const NoiseMesh = React.forwardRef<HTMLDivElement, NoiseMeshProps>(
  (
    {
      className,
      children,
      colors = ["#7c6aff", "#ff6bcb", "#080808", "#4fd1c5"],
      speed = 1,
      mouseInfluence = 0.15,
      ...props
    },
    ref
  ) => {
    const { x, y } = useMousePosition();
    const [offset, setOffset] = React.useState({ x: 50, y: 50 });

    useMotionValueEvent(x, "change", (latestX) => {
      if (typeof window === "undefined") return;
      const nx = 50 + ((latestX / window.innerWidth) - 0.5) * mouseInfluence * 100;
      setOffset((prev) => ({ ...prev, x: nx }));
    });

    useMotionValueEvent(y, "change", (latestY) => {
      if (typeof window === "undefined") return;
      const ny = 50 + ((latestY / window.innerHeight) - 0.5) * mouseInfluence * 100;
      setOffset((prev) => ({ ...prev, y: ny }));
    });

    return (
      <div
        ref={ref}
        className={cn("relative overflow-hidden", className)}
        data-kush="noise-mesh"
        {...props}
      >
        <div
          className="absolute inset-[-50%] kush-noise-mesh"
          style={{
            background: `
              radial-gradient(ellipse at ${offset.x}% ${offset.y}%, ${colors[0]}88 0%, transparent 50%),
              radial-gradient(ellipse at ${100 - offset.x}% ${offset.y}%, ${colors[1]}66 0%, transparent 45%),
              radial-gradient(ellipse at 50% 100%, ${colors[3]}55 0%, transparent 50%),
              ${colors[2]}
            `,
            animationDuration: `${8 / speed}s`
          }}
        />
        <div className="absolute inset-0 kush-grain opacity-[0.06]" />
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);
NoiseMesh.displayName = "NoiseMesh";
