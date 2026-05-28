"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "../../utils/cn";

export interface CardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  variant?: "default" | "glass" | "elevated" | "bordered";
  hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      hoverEffect = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "rounded-lg border text-kush-primary font-sans overflow-hidden transition-[background,border-color,box-shadow,transform] duration-300";

    const variants = {
      default: "bg-kush-surface/95 border-white/[0.08] shadow-[0_1px_0_rgba(255,255,255,0.04)_inset]",
      glass: "kush-glass",
      elevated: "bg-kush-surface border-white/[0.08] shadow-[0_22px_70px_rgba(0,0,0,0.45)]",
      bordered: "border-white/[0.1] bg-transparent"
    };

    const hoverMotion = hoverEffect
      ? {
          whileHover: {
            y: -3,
            borderColor: "rgba(255, 255, 255, 0.16)",
            boxShadow: "0 18px 50px -24px rgba(124, 106, 255, 0.52)"
          },
          transition: { type: "spring", stiffness: 300, damping: 20 }
        }
      : {};

    return (
      <motion.div
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...hoverMotion}
        {...(props as any)}
      >
        {children}
      </motion.div>
    );
  }
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-xl font-semibold leading-tight tracking-normal font-heading text-white", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm leading-relaxed text-neutral-400", className)} {...props} />
  )
);
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0 text-sm leading-relaxed text-neutral-300", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-6 pt-0 border-t border-white/[0.03] mt-4", className)} {...props} />
  )
);
CardFooter.displayName = "CardFooter";
