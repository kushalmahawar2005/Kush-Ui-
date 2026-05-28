"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

interface TabsContextProps {
  value: string;
  onValueChange: (value: string) => void;
  baseId: string;
  variant?: "pill" | "underline";
}

const TabsContext = React.createContext<TabsContextProps | null>(null);

function useTabs() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs components must be used within a <Tabs /> container");
  }
  return context;
}

export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue: string;
  value?: string;
  onValueChange?: (value: string) => void;
  variant?: "pill" | "underline";
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ className, defaultValue, value, onValueChange, variant = "pill", children, ...props }, ref) => {
    const [activeTab, setActiveTab] = React.useState(value || defaultValue);
    const generatedId = React.useId();

    React.useEffect(() => {
      if (value !== undefined) {
        setActiveTab(value);
      }
    }, [value]);

    const handleValueChange = React.useCallback(
      (val: string) => {
        if (value === undefined) {
          setActiveTab(val);
        }
        onValueChange?.(val);
      },
      [value, onValueChange]
    );

    return (
      <TabsContext.Provider value={{ value: activeTab, onValueChange: handleValueChange, baseId: generatedId, variant }}>
        <div ref={ref} className={cn("w-full font-sans text-white", className)} {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = "Tabs";

export const TabsList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { variant } = useTabs();

    return (
      <div
        ref={ref}
        role="tablist"
        className={cn(
          "inline-flex items-center justify-start p-1 bg-kush-surface/60 border border-kush-border rounded-lg",
          variant === "underline" && "bg-transparent border-b border-kush-border rounded-none p-0 w-full",
          className
        )}
        {...props}
      />
    );
  }
);
TabsList.displayName = "TabsList";

export interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, children, ...props }, ref) => {
    const { value: activeValue, onValueChange, baseId, variant } = useTabs();
    const isActive = activeValue === value;
    const tabId = `${baseId}-trigger-${value}`;
    const panelId = `${baseId}-content-${value}`;

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        aria-selected={isActive}
        aria-controls={panelId}
        id={tabId}
        tabIndex={isActive ? 0 : -1}
        onClick={() => onValueChange(value)}
        className={cn(
          "relative flex items-center justify-center px-4 py-2 text-sm font-medium tracking-normal transition-colors cursor-pointer select-none rounded-md outline-none focus-visible:ring-2 focus-visible:ring-kush-accent/60",
          isActive ? "text-white" : "text-kush-muted hover:text-neutral-300",
          variant === "underline" && "rounded-none border-b-2 border-transparent px-5 py-3 -mb-[2px]",
          className
        )}
        {...props}
      >
        {isActive && variant === "pill" && (
          <motion.div
            layoutId={`${baseId}-tabs-active-pill`}
            className="absolute inset-0 bg-white/5 border border-white/[0.04] rounded-md -z-10"
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
          />
        )}
        {isActive && variant === "underline" && (
          <motion.div
            layoutId={`${baseId}-tabs-active-underline`}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-kush-accent"
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
          />
        )}
        {children}
      </button>
    );
  }
);
TabsTrigger.displayName = "TabsTrigger";

export interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, children, ...props }, ref) => {
    const { value: activeValue, baseId } = useTabs();
    const tabId = `${baseId}-trigger-${value}`;
    const panelId = `${baseId}-content-${value}`;

    if (activeValue !== value) return null;

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.2 }}
        role="tabpanel"
        id={panelId}
        aria-labelledby={tabId}
        className={cn("mt-4 outline-none focus:outline-none", className)}
        {...(props as any)}
      >
        {children}
      </motion.div>
    );
  }
);
TabsContent.displayName = "TabsContent";
