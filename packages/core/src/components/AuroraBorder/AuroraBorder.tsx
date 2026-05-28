"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface AuroraBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  borderWidth?: number;
  speed?: "slow" | "normal" | "fast";
  colors?: string[];
}

export const AuroraBorder = React.forwardRef<HTMLDivElement, AuroraBorderProps>(
  (
    {
      className,
      children,
      borderWidth = 2,
      speed = "normal",
      colors = ["#7c6aff", "#ff6bcb", "#4fd1c5", "#7c6aff"],
      ...props
    },
    ref
  ) => {
    const speedClass = {
      slow: "kush-aurora-slow",
      normal: "kush-aurora",
      fast: "kush-aurora-fast"
    };

    return (
      <div
        ref={ref}
        className={cn("relative rounded-xl p-[1px] overflow-hidden", className)}
        style={{ padding: borderWidth }}
        {...props}
      >
        <div
          className={cn("absolute inset-[-50%] kush-aurora-spin opacity-90", speedClass[speed])}
          style={{
            background: `conic-gradient(from 0deg, ${colors.join(", ")})`
          }}
        />
        <div className="relative z-10 h-full w-full rounded-[10px] bg-kush-bg/95 backdrop-blur-md">
          {children}
        </div>
      </div>
    );
  }
);
AuroraBorder.displayName = "AuroraBorder";
