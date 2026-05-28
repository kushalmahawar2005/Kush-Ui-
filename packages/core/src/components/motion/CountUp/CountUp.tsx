"use client";

import * as React from "react";
import { cn } from "../../../utils/cn";
import { useCountUp } from "../../../hooks/useCountUp";

export interface CountUpProps extends React.HTMLAttributes<HTMLSpanElement> {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  trigger?: "mount" | "scroll";
}

export const CountUp = React.forwardRef<HTMLSpanElement, CountUpProps>(
  (
    { className, to, from, duration, prefix = "", suffix = "", decimals = 0, trigger = "scroll", ...props },
    ref
  ) => {
    const { ref: innerRef, formatted } = useCountUp({ to, from, duration, decimals, trigger });

    return (
      <span
        ref={(node) => {
          (innerRef as React.MutableRefObject<HTMLSpanElement | null>).current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("tabular-nums font-heading font-bold", className)}
        data-kush="count-up"
        {...props}
      >
        {prefix}
        {formatted}
        {suffix}
      </span>
    );
  }
);
CountUp.displayName = "CountUp";
