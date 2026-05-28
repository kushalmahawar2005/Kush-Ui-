"use client";

import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { X, CheckCircle, AlertTriangle, Info } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../utils/cn";

export interface ToastItem {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "success" | "destructive" | "accent";
  action?: React.ReactNode;
}

type ToastContextType = {
  toast: (item: Omit<ToastItem, "id">) => string;
  dismiss: (id: string) => void;
};

const ToastContext = (() => {
  const globalKey = "__kush_toast_context__";
  if (!(globalThis as any)[globalKey]) {
    (globalThis as any)[globalKey] = React.createContext<ToastContextType | null>(null);
  }
  return (globalThis as any)[globalKey] as React.Context<ToastContextType | null>;
})();

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);

  const toast = React.useCallback((item: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { ...item, id }]);
    return id;
  }, []);

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      <ToastPrimitive.Provider swipeDirection="right">
        {children}
        <AnimatePresence>
          {toasts.map(({ id, title, description, variant = "default", action }) => {
            const icons = {
              default: <Info className="h-5 w-5 text-neutral-400" />,
              success: <CheckCircle className="h-5 w-5 text-emerald-400" />,
              accent: <Info className="h-5 w-5 text-kush-accent" />,
              destructive: <AlertTriangle className="h-5 w-5 text-red-400" />
            };

            const borderColors = {
              default: "border-kush-border bg-kush-surface",
              success: "border-emerald-800/40 bg-kush-surface",
              accent: "border-kush-accent/40 bg-kush-surface",
              destructive: "border-red-800/40 bg-kush-surface"
            };

            return (
              <ToastPrimitive.Root
                key={id}
                open
                onOpenChange={(open) => {
                  if (!open) dismiss(id);
                }}
                forceMount
                asChild
              >
                <motion.li
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  layout
                  className={cn(
                    "flex w-full max-w-md items-start gap-3 rounded-lg border p-4 shadow-xl pointer-events-auto kush-glass text-white font-sans mb-3",
                    borderColors[variant]
                  )}
                >
                  <div className="shrink-0 mt-0.5">{icons[variant]}</div>
                  <div className="flex-1 space-y-1">
                    {title && (
                      <ToastPrimitive.Title className="text-sm font-semibold tracking-wide">
                        {title}
                      </ToastPrimitive.Title>
                    )}
                    {description && (
                      <ToastPrimitive.Description className="text-xs text-kush-muted leading-relaxed">
                        {description}
                      </ToastPrimitive.Description>
                    )}
                  </div>
                  {action && (
                    <ToastPrimitive.Action asChild altText="action">
                      <div className="shrink-0">{action}</div>
                    </ToastPrimitive.Action>
                  )}
                  <ToastPrimitive.Close className="shrink-0 rounded-sm opacity-50 transition-opacity hover:opacity-100 focus:outline-none focus:ring-1 focus:ring-kush-accent cursor-pointer">
                    <X className="h-4 w-4" />
                  </ToastPrimitive.Close>
                </motion.li>
              </ToastPrimitive.Root>
            );
          })}
        </AnimatePresence>
        <ToastPrimitive.Viewport className="fixed bottom-0 right-0 z-50 flex flex-col p-6 max-h-screen w-full md:max-w-[420px] pointer-events-none list-none outline-none" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}
