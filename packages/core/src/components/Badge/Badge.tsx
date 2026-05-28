"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "../../utils/cn";

export interface BadgeProps extends Omit<HTMLMotionProps<"span">, "ref"> {
  variant?: "default" | "outline" | "accent" | "success" | "warning" | "destructive";
  interactive?: boolean;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = "default",
      interactive = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold font-sans tracking-wide select-none";

    const variants = {
      default: "bg-white/10 text-white border border-transparent",
      outline: "border border-kush-border text-kush-muted",
      accent: "bg-kush-accent/15 text-kush-accent border border-kush-accent/20",
      success: "bg-emerald-950/50 text-emerald-400 border border-emerald-800/30",
      warning: "bg-amber-950/50 text-amber-400 border border-amber-800/30",
      destructive: "bg-red-950/50 text-red-400 border border-red-800/30"
    };

    const motionProps = interactive
      ? {
          whileHover: { scale: 1.05, filter: "brightness(1.1)" },
          whileTap: { scale: 0.95 },
          transition: { type: "spring", stiffness: 450, damping: 15 },
          className: cn(baseStyles, variants[variant], "cursor-pointer", className)
        }
      : {
          className: cn(baseStyles, variants[variant], className)
        };

    return (
      <motion.span
        ref={ref}
        {...motionProps}
        {...(props as any)}
      >
        {children}
      </motion.span>
    );
  }
);

Badge.displayName = "Badge";
