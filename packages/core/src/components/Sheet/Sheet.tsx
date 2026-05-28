"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "../../utils/cn";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  side?: "left" | "right";
  title?: string;
  description?: string;
}

export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>(({ className, children, side = "right", title, description, ...props }, ref) => {
  const slideX = side === "right" ? "100%" : "-100%";

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay asChild>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        />
      </DialogPrimitive.Overlay>
      <DialogPrimitive.Content ref={ref} asChild {...props}>
        <motion.div
          initial={{ x: slideX }}
          animate={{ x: 0 }}
          exit={{ x: slideX }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className={cn(
            "fixed top-0 z-50 flex h-full w-full max-w-md flex-col border-white/10 bg-kush-surface/95 p-6 shadow-2xl backdrop-blur-xl outline-none",
            side === "right" ? "right-0 border-l" : "left-0 border-r",
            className
          )}
        >
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              {title && (
                <DialogPrimitive.Title className="text-lg font-bold text-white font-heading">
                  {title}
                </DialogPrimitive.Title>
              )}
              {description && (
                <DialogPrimitive.Description className="text-sm text-kush-muted mt-1">
                  {description}
                </DialogPrimitive.Description>
              )}
            </div>
            <DialogPrimitive.Close asChild>
              <button
                type="button"
                className="shrink-0 rounded-md p-1.5 text-kush-muted hover:text-white hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kush-accent cursor-pointer"
                aria-label="Close panel"
              >
                <X className="h-5 w-5" />
              </button>
            </DialogPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto">{children}</div>
        </motion.div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});
SheetContent.displayName = "SheetContent";

export interface SheetPanelProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  side?: "left" | "right";
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

/** Controlled sheet with correct open/close lifecycle (use when wiring state yourself). */
export function SheetPanel({
  open,
  onOpenChange,
  trigger,
  side = "right",
  title,
  description,
  children,
  className
}: SheetPanelProps) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}
      <AnimatePresence>
        {isOpen && (
          <SheetContent
            side={side}
            title={title}
            description={description}
            className={className}
          >
            {children}
          </SheetContent>
        )}
      </AnimatePresence>
    </Sheet>
  );
}
