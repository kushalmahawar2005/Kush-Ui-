"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  speed?: "slow" | "normal" | "fast";
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  gap?: number;
}

const speedDuration = { slow: "45s", normal: "28s", fast: "16s" };

export const Marquee = React.forwardRef<HTMLDivElement, MarqueeProps>(
  (
    { className, children, speed = "normal", direction = "left", pauseOnHover = true, gap = 48, ...props },
    ref
  ) => {
    const items = React.Children.toArray(children);
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
          pauseOnHover && "group",
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "flex min-w-full shrink-0 items-center kush-marquee-track",
            direction === "right" && "kush-marquee-reverse",
            pauseOnHover && "group-hover:[animation-play-state:paused]"
          )}
          style={
            {
              "--marquee-duration": speedDuration[speed],
              "--marquee-gap": `${gap}px`,
              gap: `${gap}px`
            } as React.CSSProperties
          }
        >
          {[...items, ...items].map((child, i) => (
            <div key={i} className="flex shrink-0 items-center">
              {child}
            </div>
          ))}
        </div>
      </div>
    );
  }
);
Marquee.displayName = "Marquee";
