"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "../../utils/cn";

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: string;
}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, id, ...props }, ref) => {
  const generatedId = React.useId();
  const checkboxId = id || generatedId;

  return (
    <div className="flex items-center gap-2.5">
      <CheckboxPrimitive.Root
        ref={ref}
        id={checkboxId}
        className={cn(
          "peer h-5 w-5 shrink-0 rounded border border-white/15 bg-black/40 transition-all duration-200 hover:border-kush-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kush-accent data-[state=checked]:border-kush-accent data-[state=checked]:bg-kush-accent data-[state=checked]:shadow-[0_0_14px_rgba(124,106,255,0.4)] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator asChild>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
            className="flex items-center justify-center text-white"
          >
            <Check className="h-3.5 w-3.5 stroke-[3]" />
          </motion.span>
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && (
        <label htmlFor={checkboxId} className="text-sm text-neutral-300 cursor-pointer select-none">
          {label}
        </label>
      )}
    </div>
  );
});
Checkbox.displayName = "Checkbox";
