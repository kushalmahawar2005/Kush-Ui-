"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "../../utils/cn";

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  sticky?: boolean;
}

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ className, sticky = true, children, ...props }, ref) => {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = React.useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
      if (latest > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    });

    return (
      <motion.header
        ref={ref as any}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className={cn(
          "w-full top-0 left-0 z-50 transition-all duration-300 font-sans border-b",
          sticky ? "sticky" : "relative",
          scrolled
            ? "bg-kush-bg/80 backdrop-blur-md border-kush-border py-3 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
            : "bg-transparent border-transparent py-5",
          className
        )}
        {...(props as any)}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {children}
        </div>
      </motion.header>
    );
  }
);
Navbar.displayName = "Navbar";

export const NavbarBrand = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center gap-2 font-heading text-lg font-bold text-white cursor-pointer select-none", className)}
      {...props}
    />
  )
);
NavbarBrand.displayName = "NavbarBrand";

export const NavbarContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("hidden md:flex items-center gap-8 text-sm", className)}
      {...props}
    />
  )
);
NavbarContent.displayName = "NavbarContent";

export interface NavbarLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
  asChild?: boolean;
}

export const NavbarLink = React.forwardRef<HTMLAnchorElement, NavbarLinkProps>(
  ({ className, active, asChild = false, children, ...props }, ref) => {
    const linkClassName = cn(
      "relative text-sm transition-colors duration-250 cursor-pointer select-none py-1 hover:text-white",
      active ? "text-white font-medium" : "text-kush-muted",
      className
    );

    const indicator = active ? (
      <motion.div
        layoutId="navbar-active-indicator"
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-kush-accent"
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      />
    ) : null;

    if (asChild) {
      const child = React.Children.only(children) as React.ReactElement<{
        className?: string;
        children?: React.ReactNode;
      }>;

      return React.cloneElement(child, {
        ...(props as any),
        ...(ref ? ({ ref } as any) : {}),
        className: cn(linkClassName, child.props.className),
        children: (
          <>
            {child.props.children}
            {indicator}
          </>
        )
      });
    }

    return (
      <a
        ref={ref}
        className={linkClassName}
        {...props}
      >
        {children}
        {indicator}
      </a>
    );
  }
);
NavbarLink.displayName = "NavbarLink";
