"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "../../utils/cn";

export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4;
}

export const BentoGrid = React.forwardRef<HTMLDivElement, BentoGridProps>(
  ({ className, columns = 3, children, ...props }, ref) => {
    const colClass = {
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
    };
    return (
      <div
        ref={ref}
        className={cn("grid auto-rows-[minmax(140px,auto)] gap-4", colClass[columns], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
BentoGrid.displayName = "BentoGrid";

export interface BentoItemProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
  featured?: boolean;
}

export const BentoItem = React.forwardRef<HTMLDivElement, BentoItemProps>(
  ({ className, colSpan = 1, rowSpan = 1, featured = false, children, ...props }, ref) => {
    const span = {
      1: "",
      2: "sm:col-span-2",
      3: "sm:col-span-2 lg:col-span-3"
    };
    const row = { 1: "", 2: "row-span-2" };
    return (
      <motion.div
        ref={ref}
        whileHover={{ scale: 1.01 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={cn(
          "relative overflow-hidden rounded-xl border border-white/[0.08] bg-kush-surface/90 p-6",
          featured &&
            "border-kush-accent/30 bg-gradient-to-br from-kush-accent/10 via-kush-surface to-kush-surface shadow-[0_0_60px_-20px_rgba(124,106,255,0.45)]",
          span[colSpan],
          row[rowSpan],
          className
        )}
        {...(props as object)}
      >
        {children}
      </motion.div>
    );
  }
);
BentoItem.displayName = "BentoItem";
