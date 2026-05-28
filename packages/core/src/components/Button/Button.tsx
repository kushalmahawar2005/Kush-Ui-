"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { motion, HTMLMotionProps } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import { cn } from "../../utils/cn";
import { useMagnetic } from "../../hooks/useMagnetic";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
  variant?: "solid" | "ghost" | "glow" | "outline" | "destructive" | "magnetic";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "solid",
      size = "md",
      asChild = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      onClick,
      type = "button",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative isolate inline-flex shrink-0 items-center justify-center overflow-hidden whitespace-nowrap font-sans font-medium leading-none tracking-normal transition-[background,border-color,box-shadow,color,opacity,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kush-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-kush-bg disabled:pointer-events-none disabled:opacity-45 data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45 data-[loading=true]:pointer-events-none data-[loading=true]:opacity-80 select-none cursor-pointer";

    const variants = {
      solid:
        "border border-white/15 bg-white text-neutral-950 shadow-[0_1px_0_rgba(255,255,255,0.2)_inset,0_12px_30px_rgba(255,255,255,0.08)] hover:bg-neutral-200",
      ghost:
        "border border-transparent text-neutral-200 hover:bg-white/[0.06] hover:text-white",
      outline:
        "border border-white/[0.12] bg-white/[0.03] text-neutral-100 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] hover:border-white/25 hover:bg-white/[0.07]",
      glow:
        "border border-kush-accent/55 bg-kush-accent text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_14px_36px_rgba(124,106,255,0.28)] hover:bg-[#8c7dff] hover:border-kush-accent hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_18px_44px_rgba(124,106,255,0.38)]",
      destructive:
        "border border-red-500/45 bg-red-950/80 text-red-100 shadow-[0_12px_30px_rgba(239,68,68,0.16)] hover:border-red-400/70 hover:bg-red-900/90",
      magnetic:
        "border border-kush-accent/50 bg-gradient-to-b from-kush-accent to-[#5b4de0] text-white shadow-[0_0_40px_rgba(124,106,255,0.35)] hover:shadow-[0_0_55px_rgba(124,106,255,0.5)]"
    };

    const sizes = {
      sm: "h-9 px-3.5 text-xs rounded-md gap-1.5",
      md: "h-10 px-4 text-sm rounded-md gap-2",
      lg: "h-12 px-5 text-sm rounded-lg gap-2.5"
    };

    const classNames = cn(baseStyles, variants[variant], sizes[size], className);
    const isDisabled = disabled || loading;
    const magneticRef = React.useRef<HTMLButtonElement>(null);
    const magneticMotion = useMagnetic(magneticRef, { strength: 0.4, radius: 140 });
    const useMagneticStyle = variant === "magnetic" && !asChild;

    if (asChild) {
      return (
        <Slot
          ref={ref as any}
          aria-disabled={isDisabled || undefined}
          data-disabled={isDisabled ? "true" : undefined}
          data-loading={loading ? "true" : undefined}
          onClick={(event) => {
            if (isDisabled) {
              event.preventDefault();
              event.stopPropagation();
              return;
            }
            onClick?.(event as any);
          }}
          className={classNames}
          {...(props as any)}
        >
          {React.Children.only(children as React.ReactElement)}
        </Slot>
      );
    }

    const setRefs = (node: HTMLButtonElement | null) => {
      (magneticRef as React.MutableRefObject<HTMLButtonElement | null>).current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    return (
      <motion.button
        ref={variant === "magnetic" ? setRefs : ref}
        type={type}
        disabled={isDisabled}
        onClick={onClick}
        data-loading={loading ? "true" : undefined}
        data-kush="button"
        style={useMagneticStyle ? { x: magneticMotion.x, y: magneticMotion.y } : undefined}
        whileHover={{ scale: isDisabled || variant === "magnetic" ? 1 : 1.02 }}
        whileTap={{ scale: isDisabled ? 1 : 0.96 }}
        transition={{ type: "spring", stiffness: variant === "magnetic" ? 500 : 400, damping: 15 }}
        className={classNames}
        {...(props as object)}
      >
        {loading && (
          <LoaderCircle className="-ml-0.5 h-4 w-4 animate-spin text-current" aria-hidden="true" />
        )}
        {!loading && leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
        {children}
        {!loading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
