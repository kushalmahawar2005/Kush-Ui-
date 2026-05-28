"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "../../utils/cn";

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  strength?: number;
  radius?: number;
}

export const MagneticButton = React.forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ className, children, strength = 0.35, radius = 140, disabled, ...props }, ref) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 260, damping: 22 });
    const springY = useSpring(y, { stiffness: 260, damping: 22 });

    const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > radius) {
        x.set(0);
        y.set(0);
        return;
      }
      const pull = (1 - dist / radius) * strength;
      x.set(dx * pull);
      y.set(dy * pull);
    };

    const reset = () => {
      x.set(0);
      y.set(0);
    };

    return (
      <motion.button
        ref={ref}
        disabled={disabled}
        style={{ x: springX, y: springY }}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        onBlur={reset}
        whileTap={{ scale: disabled ? 1 : 0.96 }}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full border border-kush-accent/40 bg-gradient-to-b from-kush-accent to-[#5b4de0] px-8 py-3 text-sm font-semibold text-white shadow-[0_0_40px_rgba(124,106,255,0.35)] transition-shadow hover:shadow-[0_0_55px_rgba(124,106,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kush-accent disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          className
        )}
        {...(props as object)}
      >
        <span className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.button>
    );
  }
);
MagneticButton.displayName = "MagneticButton";
