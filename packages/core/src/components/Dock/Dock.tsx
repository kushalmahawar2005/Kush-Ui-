"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

export interface DockItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  active?: boolean;
}

export interface DockProps extends React.HTMLAttributes<HTMLDivElement> {
  items: DockItem[];
  magnification?: number;
}

export const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  ({ className, items, magnification = 1.35, ...props }, ref) => {
    const [hovered, setHovered] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-end gap-2 rounded-2xl border border-white/10 bg-kush-surface/80 px-4 py-3 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]",
          className
        )}
        {...props}
      >
        {items.map((item) => {
          const isHovered = hovered === item.id;
          const scale = isHovered ? magnification : item.active ? 1.15 : 1;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={item.onClick}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(item.id)}
              onBlur={() => setHovered(null)}
              animate={{ scale, y: isHovered ? -8 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className={cn(
                "relative flex h-12 w-12 items-center justify-center rounded-xl border transition-colors",
                item.active
                  ? "border-kush-accent/50 bg-kush-accent/20 text-white"
                  : "border-white/[0.06] bg-white/[0.04] text-neutral-300 hover:text-white"
              )}
              aria-label={item.label}
            >
              {item.icon}
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-kush-surface border border-white/10 px-2 py-0.5 text-[10px] font-medium text-white"
                >
                  {item.label}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    );
  }
);
Dock.displayName = "Dock";
