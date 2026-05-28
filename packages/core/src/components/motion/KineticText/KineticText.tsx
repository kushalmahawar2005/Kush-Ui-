"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../../utils/cn";
import { useKushInView } from "../../../hooks/useKushInView";
import { prefersReducedMotion } from "../../../utils/animations";

export type KineticVariant = "wave" | "stagger" | "scramble" | "typewriter" | "split-reveal";
export type KineticTrigger = "mount" | "scroll" | "hover";

export interface KineticTextProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  variant?: KineticVariant;
  trigger?: KineticTrigger;
  staggerDelay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";

export const KineticText = React.forwardRef<HTMLDivElement, KineticTextProps>(
  (
    {
      className,
      text,
      variant = "stagger",
      trigger = "scroll",
      staggerDelay = 0.04,
      as: Tag = "h2",
      ...props
    },
    ref
  ) => {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const inView = useKushInView(containerRef, { once: true, threshold: 0.25 });
    const [hovered, setHovered] = React.useState(false);
    const [scrambleText, setScrambleText] = React.useState(text);
    const [visible, setVisible] = React.useState(0);

    const shouldAnimate =
      trigger === "mount" || (trigger === "scroll" && inView) || (trigger === "hover" && hovered);

    React.useImperativeHandle(ref, () => containerRef.current as HTMLDivElement);

    React.useEffect(() => {
      if (variant !== "scramble" || !shouldAnimate) {
        setScrambleText(text);
        return;
      }
      if (prefersReducedMotion()) {
        setScrambleText(text);
        return;
      }
      let frame = 0;
      let iteration = 0;
      const max = 12;
      const id = window.setInterval(() => {
        setScrambleText(
          text
            .split("")
            .map((char, i) =>
              char === " "
                ? " "
                : i < iteration
                  ? text[i]
                  : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
            )
            .join("")
        );
        iteration += 0.5;
        frame += 1;
        if (frame >= max) {
          clearInterval(id);
          setScrambleText(text);
        }
      }, 40);
      return () => clearInterval(id);
    }, [shouldAnimate, text, variant]);

    React.useEffect(() => {
      if (variant !== "typewriter" || !shouldAnimate) {
        setVisible(variant === "typewriter" ? 0 : text.length);
        return;
      }
      setVisible(0);
      const id = window.setInterval(() => {
        setVisible((v) => {
          if (v >= text.length) {
            clearInterval(id);
            return v;
          }
          return v + 1;
        });
      }, 45);
      return () => clearInterval(id);
    }, [shouldAnimate, text, variant]);

    if (variant === "scramble") {
      return (
        <div
          ref={containerRef}
          className={cn(className)}
          onMouseEnter={() => trigger === "hover" && setHovered(true)}
          onMouseLeave={() => trigger === "hover" && setHovered(false)}
          data-kush="kinetic-text"
          {...props}
        >
          <Tag className="font-heading font-extrabold tracking-tight text-white font-mono">{scrambleText}</Tag>
        </div>
      );
    }

    if (variant === "typewriter") {
      return (
        <div ref={containerRef} className={cn(className)} data-kush="kinetic-text" {...props}>
          <Tag className="font-heading font-extrabold tracking-tight text-white">
            {text.slice(0, visible)}
            <span className="inline-block w-[2px] h-[1em] bg-kush-accent ml-0.5 animate-pulse align-middle" />
          </Tag>
        </div>
      );
    }

    const chars = text.split("");

    return (
      <div
        ref={containerRef}
        className={cn("overflow-hidden", className)}
        onMouseEnter={() => trigger === "hover" && setHovered(true)}
        onMouseLeave={() => trigger === "hover" && setHovered(false)}
        data-kush="kinetic-text"
        {...props}
      >
        <Tag className="flex flex-wrap gap-x-[0.25em] font-heading font-extrabold tracking-tight text-white">
          {chars.map((char, i) => {
            const delay = i * staggerDelay;
            const initialY = variant === "wave" ? 20 : variant === "split-reveal" ? "110%" : 24;
            return (
              <motion.span
                key={`${char}-${i}`}
                className="inline-block"
                initial={{ opacity: 0, y: initialY }}
                animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: initialY }}
                transition={{
                  duration: variant === "wave" ? 0.55 : 0.45,
                  delay,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            );
          })}
        </Tag>
      </div>
    );
  }
);
KineticText.displayName = "KineticText";
