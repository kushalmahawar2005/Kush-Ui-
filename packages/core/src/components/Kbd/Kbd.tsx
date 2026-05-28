"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  keys: string[];
  variant?: "default" | "accent";
}

export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, keys, variant = "default", ...props }, ref) => (
    <kbd
      ref={ref}
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    >
      {keys.map((key, i) => (
        <React.Fragment key={`${key}-${i}`}>
          {i > 0 && <span className="text-[10px] text-kush-muted font-sans">+</span>}
          <span
            className={cn(
              "inline-flex min-w-[1.5rem] items-center justify-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide",
              variant === "accent"
                ? "border-kush-accent/40 bg-kush-accent/15 text-kush-accent shadow-[0_0_12px_rgba(124,106,255,0.2)]"
                : "border-white/10 bg-white/[0.04] text-neutral-300"
            )}
          >
            {key}
          </span>
        </React.Fragment>
      ))}
    </kbd>
  )
);
Kbd.displayName = "Kbd";
