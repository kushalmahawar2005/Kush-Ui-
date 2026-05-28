"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@kush-ui/core";
import { componentRegistry } from "../lib/component-registry";

const quickLinks = [
  { label: "Docs Home", href: "/docs" },
  { label: "Installation", href: "/docs/installation" },
  { label: "Components", href: "/docs/components" },
  { label: "Templates", href: "/templates" },
  { label: "Showcase", href: "/showcase" }
];

const categories = [
  { id: "primitives", label: "Primitives" },
  { id: "signature", label: "Signature" },
  { id: "motion", label: "Motion" },
  { id: "effects", label: "Effects" },
  { id: "layout", label: "Layout" }
] as const;

export function DocsSidebar() {
  const pathname = usePathname();
  const totalCount = componentRegistry.length;

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-6">
        <div className="rounded-xl border border-white/[0.06] bg-kush-surface/70 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <p className="text-[10px] uppercase tracking-[0.3em] text-kush-muted">Docs</p>
          <nav className="mt-4 space-y-1">
            {quickLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? "bg-white/8 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset]"
                      : "text-neutral-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-kush-accent" />}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="rounded-xl border border-white/[0.06] bg-kush-surface/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] uppercase tracking-[0.3em] text-kush-muted">Components</p>
            <Badge variant="outline" className="text-[10px]">
              {totalCount}
            </Badge>
          </div>

          <div className="mt-4 space-y-4">
            {categories.map((category) => {
              const items = componentRegistry.filter((entry) => entry.category === category.id);
              if (!items.length) return null;
              return (
                <div key={category.id}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-kush-accent">
                    {category.label}
                  </p>
                  <div className="mt-2 space-y-1">
                    {items.map((entry) => {
                      const href = `/docs/${entry.slug}`;
                      const isActive = pathname === href;
                      return (
                        <Link
                          key={entry.slug}
                          href={href}
                          className={`block rounded-md px-3 py-1.5 text-xs transition-colors ${
                            isActive
                              ? "bg-white/8 text-white"
                              : "text-neutral-300 hover:text-white hover:bg-white/5"
                          }`}
                        >
                          {entry.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
}
