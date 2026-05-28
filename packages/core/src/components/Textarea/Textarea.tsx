"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, showCount, maxLength, value, defaultValue, id, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id || generatedId;
    const [length, setLength] = React.useState(
      String(value ?? defaultValue ?? "").length
    );

    return (
      <div className="w-full flex flex-col gap-1.5 font-sans">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-xs font-semibold uppercase tracking-wider text-kush-muted select-none"
          >
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => {
            setLength(e.target.value.length);
            props.onChange?.(e);
          }}
          aria-invalid={!!error}
          className={cn(
            "min-h-[120px] w-full resize-y rounded-md border bg-black/30 px-3.5 py-3 text-sm text-white transition-[background,border-color,box-shadow] duration-200 placeholder:text-neutral-600 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            error
              ? "border-red-500/50 focus:border-red-500"
              : "border-white/[0.1] focus:border-kush-accent/70 focus:bg-kush-surface/70 focus:shadow-[0_0_0_3px_rgba(124,106,255,0.12)]",
            className
          )}
          {...props}
        />
        <div className="flex items-center justify-between gap-2">
          {error ? (
            <span className="text-xs text-red-400 font-medium">{error}</span>
          ) : (
            <span />
          )}
          {showCount && maxLength && (
            <span className="text-[10px] font-mono text-kush-muted tabular-nums">
              {length}/{maxLength}
            </span>
          )}
        </div>
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
