"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface GrainOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  opacity?: number;
  blend?: "overlay" | "soft-light" | "multiply";
}

export const GrainOverlay = React.forwardRef<HTMLDivElement, GrainOverlayProps>(
  ({ className, opacity = 0.04, blend = "overlay", ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none fixed inset-0 z-[100] kush-grain", className)}
      style={{
        opacity,
        mixBlendMode: blend
      }}
      {...props}
    />
  )
);
GrainOverlay.displayName = "GrainOverlay";
