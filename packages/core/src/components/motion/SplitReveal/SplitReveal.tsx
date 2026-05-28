"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../../utils/cn";
import { useKushInView } from "../../../hooks/useKushInView";

export interface SplitRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "vertical" | "horizontal";
  duration?: number;
  children?: React.ReactNode;
}

export const SplitReveal = React.forwardRef<HTMLDivElement, SplitRevealProps>(
  ({ className, children, direction = "vertical", duration = 0.7, ...props }, ref) => {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const inView = useKushInView(containerRef, { once: true, threshold: 0.2 });

    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

    const isVertical = direction === "vertical";

    return (
      <div
        ref={containerRef}
        className={cn("relative overflow-hidden", className)}
        data-kush="split-reveal"
        {...props}
      >
        <div className="relative z-0">{children}</div>
        <motion.div
          className="absolute z-10 bg-kush-bg"
          style={isVertical ? { left: 0, right: 0, top: 0, height: "50%" } : { top: 0, bottom: 0, left: 0, width: "50%" }}
          initial={false}
          animate={inView ? (isVertical ? { y: "-100%" } : { x: "-100%" }) : { y: 0, x: 0 }}
          transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        />
        <motion.div
          className="absolute z-10 bg-kush-bg"
          style={
            isVertical ? { left: 0, right: 0, bottom: 0, height: "50%" } : { top: 0, bottom: 0, right: 0, width: "50%" }
          }
          initial={false}
          animate={inView ? (isVertical ? { y: "100%" } : { x: "100%" }) : { y: 0, x: 0 }}
          transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
        />
      </div>
    );
  }
);
SplitReveal.displayName = "SplitReveal";
