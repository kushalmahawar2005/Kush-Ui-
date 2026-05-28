"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface ShimmerTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  as?: "span" | "h1" | "h2" | "h3" | "p";
  speed?: "slow" | "normal" | "fast";
  variant?: "accent" | "chrome" | "fire";
}

const speedMap = {
  slow: "kush-shimmer-slow",
  normal: "kush-shimmer",
  fast: "kush-shimmer-fast"
};

const variantMap = {
  accent: "from-white via-kush-accent to-white",
  chrome: "from-neutral-500 via-white to-neutral-400",
  fire: "from-amber-200 via-orange-400 to-rose-400"
};

export const ShimmerText = React.forwardRef<HTMLElement, ShimmerTextProps>(
  ({ className, as: Tag = "span", speed = "normal", variant = "accent", children, ...props }, ref) => {
    const Component = Tag as React.ElementType;
    return (
      <Component
        ref={ref}
        className={cn(
          "inline-block bg-gradient-to-r bg-[length:200%_auto] bg-clip-text text-transparent",
          variantMap[variant],
          speedMap[speed],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
ShimmerText.displayName = "ShimmerText";
