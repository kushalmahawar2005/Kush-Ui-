"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  variant?: "default" | "glow" | "gradient";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  indeterminate?: boolean;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      value = 0,
      max = 100,
      variant = "glow",
      size = "md",
      showLabel = false,
      indeterminate = false,
      ...props
    },
    ref
  ) => {
    const pct = Math.min(100, Math.max(0, (value / max) * 100));
    const heights = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };

    return (
      <div ref={ref} className={cn("w-full space-y-2", className)} {...props}>
        {showLabel && (
          <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-kush-muted">
            <span>Progress</span>
            <span>{indeterminate ? "..." : `${Math.round(pct)}%`}</span>
          </div>
        )}
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-full bg-white/[0.06] border border-white/[0.04]",
            heights[size]
          )}
          role="progressbar"
          aria-valuenow={indeterminate ? undefined : value}
          aria-valuemin={0}
          aria-valuemax={max}
        >
          {indeterminate ? (
            <div className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-kush-accent to-transparent kush-progress-indeterminate" />
          ) : (
            <motion.div
              className={cn(
                "h-full rounded-full",
                variant === "default" && "bg-kush-accent",
                variant === "glow" &&
                  "bg-kush-accent shadow-[0_0_20px_rgba(124,106,255,0.55)]",
                variant === "gradient" &&
                  "bg-gradient-to-r from-kush-accent via-[#ff6bcb] to-[#4fd1c5]"
              )}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          )}
        </div>
      </div>
    );
  }
);
Progress.displayName = "Progress";
