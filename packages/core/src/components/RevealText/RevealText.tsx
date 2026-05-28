"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "../../utils/cn";

export interface RevealTextProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p";
}

export const RevealText = React.forwardRef<HTMLDivElement, RevealTextProps>(
  ({ className, text, delay = 0, stagger = 0.04, as: Tag = "h2", ...props }, _ref) => {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: true, margin: "-80px" });
    const words = text.split(" ");

    return (
      <div ref={containerRef} className={cn("overflow-hidden", className)} {...props}>
        <Tag className="flex flex-wrap gap-x-[0.3em] gap-y-1 font-heading font-extrabold tracking-tight text-white">
          {words.map((word, i) => (
            <span key={`${word}-${i}`} className="inline-flex overflow-hidden">
              <motion.span
                initial={{ y: "110%", opacity: 0, rotateX: 40 }}
                animate={
                  isInView
                    ? { y: 0, opacity: 1, rotateX: 0 }
                    : { y: "110%", opacity: 0, rotateX: 40 }
                }
                transition={{
                  duration: 0.55,
                  delay: delay + i * stagger,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="inline-block origin-bottom"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </Tag>
      </div>
    );
  }
);
RevealText.displayName = "RevealText";
