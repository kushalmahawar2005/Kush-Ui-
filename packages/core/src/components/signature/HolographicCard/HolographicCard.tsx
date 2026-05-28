"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../../utils/cn";

export interface HolographicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  foilIntensity?: number;
  tiltMax?: number;
  children?: React.ReactNode;
}

export const HolographicCard = React.forwardRef<HTMLDivElement, HolographicCardProps>(
  ({ className, children, foilIntensity = 0.35, tiltMax = 12, ...props }, ref) => {
    const cardRef = React.useRef<HTMLDivElement>(null);
    const [transform, setTransform] = React.useState({ rotateX: 0, rotateY: 0, glare: 50 });

    const mergedRef = (node: HTMLDivElement | null) => {
      (cardRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setTransform({
        rotateY: (x - 0.5) * tiltMax * 2,
        rotateX: (0.5 - y) * tiltMax * 2,
        glare: x * 100
      });
    };

    const onLeave = () => setTransform({ rotateX: 0, rotateY: 0, glare: 50 });

    return (
      <motion.div
        ref={mergedRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          perspective: 1000,
          transformStyle: "preserve-3d"
        }}
        className={cn("relative", className)}
        data-kush="holographic-card"
        {...(props as object)}
      >
        <motion.div
          animate={{
            rotateX: transform.rotateX,
            rotateY: transform.rotateY
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-kush-surface p-6 shadow-2xl"
          style={{ willChange: "transform" }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60 mix-blend-color-dodge transition-opacity"
            style={{
              background: `linear-gradient(
                ${105 + transform.rotateY * 2}deg,
                rgba(124,106,255,${foilIntensity}) 0%,
                rgba(255,107,203,${foilIntensity * 0.8}) 35%,
                rgba(79,209,197,${foilIntensity * 0.7}) 70%,
                rgba(124,106,255,${foilIntensity}) 100%
              )`,
              backgroundSize: "200% 200%"
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${transform.glare}% 30%, rgba(255,255,255,0.25), transparent 55%)`
            }}
          />
          <div className="relative z-10">{children}</div>
        </motion.div>
      </motion.div>
    );
  }
);
HolographicCard.displayName = "HolographicCard";
