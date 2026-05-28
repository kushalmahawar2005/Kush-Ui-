"use client";

import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "../../utils/cn";

export interface SeparatorProps
  extends React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root> {
  variant?: "default" | "glow" | "gradient";
  label?: string;
}

export const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  SeparatorProps
>(({ className, orientation = "horizontal", variant = "default", label, decorative = true, ...props }, ref) => {
  if (label && orientation === "horizontal") {
    return (
      <div className={cn("flex items-center gap-4 w-full", className)}>
        <SeparatorPrimitive.Root
          ref={ref}
          decorative={decorative}
          orientation="horizontal"
          className={cn("h-px flex-1", variant === "glow" ? "bg-kush-accent/30 shadow-[0_0_8px_rgba(124,106,255,0.4)]" : "bg-white/[0.08]")}
          {...props}
        />
        <span className="text-[10px] font-mono uppercase tracking-widest text-kush-muted shrink-0">{label}</span>
        <SeparatorPrimitive.Root
          decorative={decorative}
          orientation="horizontal"
          className={cn("h-px flex-1", variant === "glow" ? "bg-kush-accent/30" : "bg-white/[0.08]")}
        />
      </div>
    );
  }

  return (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        variant === "default" && "bg-white/[0.08]",
        variant === "glow" && "bg-kush-accent/40 shadow-[0_0_12px_rgba(124,106,255,0.35)]",
        variant === "gradient" &&
          (orientation === "horizontal"
            ? "h-px bg-gradient-to-r from-transparent via-kush-accent/60 to-transparent"
            : "w-px bg-gradient-to-b from-transparent via-kush-accent/60 to-transparent"),
        className
      )}
      {...props}
    />
  );
});
Separator.displayName = "Separator";
