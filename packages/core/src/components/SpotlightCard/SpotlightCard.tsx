"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "../../utils/cn";

export interface SpotlightCardProps extends Omit<HTMLMotionProps<"div">, "ref" | "children"> {
  children?: React.ReactNode;
  spotlightColor?: string;
  spotlightSize?: number;
  borderGlow?: boolean;
}

export const SpotlightCard = React.forwardRef<HTMLDivElement, SpotlightCardProps>(
  (
    {
      className,
      children,
      spotlightColor = "124, 106, 255",
      spotlightSize = 420,
      borderGlow = true,
      onMouseMove,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const innerRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = (node: HTMLDivElement | null) => {
      (innerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const el = innerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
      onMouseMove?.(e);
    };

    const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
      const el = innerRef.current;
      if (el) {
        el.style.setProperty("--spot-x", "50%");
        el.style.setProperty("--spot-y", "50%");
      }
      onMouseLeave?.(e);
    };

    return (
      <motion.div
        ref={mergedRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className={cn(
          "group relative overflow-hidden rounded-xl border border-white/[0.08] bg-kush-surface/80 p-[1px]",
          borderGlow && "hover:border-kush-accent/25",
          className
        )}
        style={
          {
            "--spot-x": "50%",
            "--spot-y": "50%",
            "--spot-color": spotlightColor,
            "--spot-size": `${spotlightSize}px`
          } as React.CSSProperties
        }
        {...(props as object)}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(var(--spot-size) circle at var(--spot-x) var(--spot-y), rgba(var(--spot-color), 0.22), transparent 65%)`
          }}
        />
        <div className="relative z-10 h-full w-full rounded-[11px] bg-kush-surface/90 p-6 backdrop-blur-sm">
          {children}
        </div>
      </motion.div>
    );
  }
);
SpotlightCard.displayName = "SpotlightCard";
