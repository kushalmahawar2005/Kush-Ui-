"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "../../utils/cn";

export interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> {
  label?: string;
}

export const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(({ className, label, id, ...props }, ref) => {
  const generatedId = React.useId();
  const switchId = id || generatedId;

  return (
    <div className="flex items-center gap-3">
      <SwitchPrimitive.Root
        ref={ref}
        id={switchId}
        className={cn(
          "peer relative h-6 w-11 shrink-0 cursor-pointer rounded-full border border-white/10 bg-black/50 outline-none transition-colors duration-300 data-[state=checked]:border-kush-accent/50 data-[state=checked]:bg-kush-accent/20 focus-visible:ring-2 focus-visible:ring-kush-accent disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      >
        <SwitchPrimitive.Thumb
          className="block h-5 w-5 translate-x-0.5 rounded-full bg-neutral-300 shadow-md transition-transform duration-300 data-[state=checked]:translate-x-[22px] data-[state=checked]:bg-white data-[state=checked]:shadow-[0_0_12px_rgba(124,106,255,0.6)]"
        />
        <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity peer-data-[state=checked]:opacity-100 peer-data-[state=checked]:shadow-[0_0_20px_rgba(124,106,255,0.35)_inset]" />
      </SwitchPrimitive.Root>
      {label && (
        <label htmlFor={switchId} className="text-sm text-neutral-300 cursor-pointer select-none">
          {label}
        </label>
      )}
    </div>
  );
});
Switch.displayName = "Switch";
