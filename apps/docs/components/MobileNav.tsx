"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu } from "lucide-react";
import { Button, SheetPanel } from "@kush-ui/core";

type ButtonVariant = "solid" | "ghost" | "glow" | "outline" | "destructive" | "magnetic";

export interface MobileNavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface MobileNavAction {
  label: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  variant?: ButtonVariant;
}

export interface MobileNavProps {
  title?: string;
  description?: string;
  links: MobileNavLink[];
  actions?: MobileNavAction[];
  className?: string;
}

export function MobileNav({
  title = "Menu",
  description = "Quick navigation",
  links,
  actions,
  className
}: MobileNavProps) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  const rootClassName = ["md:hidden", className].filter(Boolean).join(" ");

  const handleAction = (action: MobileNavAction) => {
    if (action.onClick) {
      action.onClick();
    }
    if (action.href) {
      if (action.href.startsWith("#")) {
        const target = document.getElementById(action.href.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.location.hash = action.href;
        }
        setOpen(false);
        return;
      }
      if (action.external) {
        window.open(action.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(action.href);
      }
    }
    setOpen(false);
  };

  return (
    <div className={rootClassName}>
      <SheetPanel
        open={open}
        onOpenChange={setOpen}
        side="right"
        title={title}
        description={description}
        trigger={
          <Button variant="outline" size="sm" className="h-9 px-3 gap-2">
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </Button>
        }
      >
        <nav className="flex flex-col gap-1.5">
          {links.map((link) => {
            if (link.href.startsWith("#")) {
              return (
                <button
                  key={`${link.label}-${link.href}`}
                  type="button"
                  onClick={() => {
                    const target = document.getElementById(link.href.slice(1));
                    if (target) {
                      target.scrollIntoView({ behavior: "smooth", block: "start" });
                    } else {
                      window.location.hash = link.href;
                    }
                    setOpen(false);
                  }}
                  className="rounded-md px-3 py-2 text-left text-sm text-neutral-200 hover:bg-white/5 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              );
            }
            if (link.external) {
              return (
                <a
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2 text-sm text-neutral-200 hover:bg-white/5 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              );
            }

            return (
              <Link
                key={`${link.label}-${link.href}`}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-neutral-200 hover:bg-white/5 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {actions && actions.length > 0 ? (
          <div className="mt-6 space-y-2 border-t border-white/[0.06] pt-4">
            {actions.map((action) => (
              <Button
                key={`${action.label}-${action.href ?? "action"}`}
                variant={action.variant ?? "glow"}
                className="w-full"
                onClick={() => handleAction(action)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        ) : null}
      </SheetPanel>
    </div>
  );
}
