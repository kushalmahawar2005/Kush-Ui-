"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "circular" | "text";
  shimmer?: boolean;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = "default", shimmer = true, ...props }, ref) => {
    const variants = {
      default: "rounded-md h-4 w-full",
      circular: "rounded-full h-12 w-12",
      text: "rounded h-3 w-full max-w-[85%]"
    };
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden bg-white/[0.06]",
          variants[variant],
          shimmer && "kush-skeleton-shimmer",
          className
        )}
        {...props}
      />
    );
  }
);
Skeleton.displayName = "Skeleton";
