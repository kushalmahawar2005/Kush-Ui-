"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../../utils/cn";

export interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  liquidIntensity?: number;
  color?: string;
}

export const LiquidButton = React.forwardRef<HTMLButtonElement, LiquidButtonProps>(
  ({ className, children, liquidIntensity = 12, color = "#7c6aff", disabled, ...props }, ref) => {
    const filterId = React.useId().replace(/:/g, "");

    return (
      <>
        <svg className="absolute w-0 h-0" aria-hidden>
          <defs>
            <filter id={filterId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={liquidIntensity} />
            </filter>
          </defs>
        </svg>
        <motion.button
          ref={ref}
          disabled={disabled}
          whileHover={{ scale: disabled ? 1 : 1.03 }}
          whileTap={{ scale: disabled ? 1 : 0.97 }}
          className={cn(
            "relative inline-flex items-center justify-center rounded-full border-2 px-8 py-3 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-50",
            className
          )}
          style={{
            borderColor: color,
            background: `linear-gradient(135deg, ${color}33, transparent)`,
            filter: `url(#${filterId})`
          }}
          data-kush="liquid-button"
          {...(props as object)}
        >
          <span className="relative z-10">{children}</span>
        </motion.button>
      </>
    );
  }
);
LiquidButton.displayName = "LiquidButton";
