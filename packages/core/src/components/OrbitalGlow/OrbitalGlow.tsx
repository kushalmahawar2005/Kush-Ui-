"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface OrbitalGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
  speed?: "slow" | "normal" | "fast";
  color?: string;
}

export const OrbitalGlow = React.forwardRef<HTMLDivElement, OrbitalGlowProps>(
  ({ className, size = 280, speed = "normal", color = "#7c6aff", children, ...props }, ref) => {
    const speedClass = { slow: "kush-orbit-slow", normal: "kush-orbit", fast: "kush-orbit-fast" };
    return (
      <div
        ref={ref}
        className={cn("relative flex items-center justify-center", className)}
        style={{ width: size, height: size }}
        {...props}
      >
        <div
          className={cn("absolute inset-0 rounded-full opacity-60 blur-2xl", speedClass[speed])}
          style={{ background: `radial-gradient(circle, ${color}40 0%, transparent 70%)` }}
        />
        <div
          className={cn(
            "absolute inset-0 rounded-full border border-dashed border-white/10",
            speedClass[speed]
          )}
          style={{ boxShadow: `0 0 40px ${color}33 inset` }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center text-center p-6">
          {children}
        </div>
      </div>
    );
  }
);
OrbitalGlow.displayName = "OrbitalGlow";
