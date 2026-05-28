"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt, fallback, size = "md", ...props }, ref) => {
    const [hasError, setHasError] = React.useState(false);

    const sizes = {
      sm: "h-8 w-8 text-xs",
      md: "h-11 w-11 text-sm",
      lg: "h-16 w-16 text-xl",
      xl: "h-24 w-24 text-3xl"
    };

    const getInitials = (name: string) => {
      const parts = name.trim().split(" ");
      if (parts.length === 0) return "";
      if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex shrink-0 overflow-hidden rounded-full border border-white/10 select-none",
          sizes[size],
          className
        )}
        {...props}
      >
        {src && !hasError ? (
          <img
            src={src}
            alt={alt || "avatar"}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover aspect-square"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-kush-surface to-kush-accent/25 text-white font-semibold font-mono tracking-wider border border-white/[0.04]"
          >
            {fallback ? getInitials(fallback) : alt ? getInitials(alt) : "UI"}
          </div>
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";
