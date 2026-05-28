"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, Layout, Monitor, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Navbar, NavbarBrand, NavbarContent, NavbarLink, Badge } from "@kush-ui/core";
import Link from "next/link";
import { MobileNav } from "../../components/MobileNav";

export default function TemplatesGallery() {
  const templates = [
    {
      id: "saas",
      title: "SaaS Landing Page",
      description: "Modern conversion-optimized landing page featuring hero sections, features grids, animated pricing tiers, and testimonial blocks.",
      badge: "Popular",
      features: ["Pricing Table", "Features Grid", "Testimonials", "Interactive CTA"]
    },
    {
      id: "agency",
      title: "Portfolio & Agency",
      description: "Minimalist, high-end editorial website layout designed for agencies and creative portfolios. High-contrast typography and media cards.",
      badge: "Editorial",
      features: ["Project Showcase", "Contact Form", "Rich Typography", "Fluid Animations"]
    },
    {
      id: "dashboard",
      title: "Product Dashboard",
      description: "Premium product analytics and system monitoring dashboard. Dark interface layout featuring data cards, tables, and responsive navigation drawers.",
      badge: "Interactive",
      features: ["Sidebar Navigation", "SVG Graphing", "System Stats", "Data Grid"]
    },
    {
      id: "dev-tool",
      title: "Developer Tool Landing",
      description: "Code-centric product showcase designed for developer platforms, API products, and CLIs. Terminal interface card and copy-paste CLI sections.",
      badge: "Tech First",
      features: ["Terminal Mockup", "CLI Showcase", "Code Block Tabs", "API Preview"]
    }
  ];

  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden pb-20">
      {/* Background radial glow */}
      <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[800px] h-[400px] bg-kush-accent/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <Navbar>
        <NavbarBrand>
          <Link href="/" className="flex items-center gap-1.5 font-heading font-extrabold tracking-wide text-white">
            <span>KUSH</span>
            <span className="text-kush-accent">UI</span>
            <span className="w-1.5 h-1.5 rounded-full bg-kush-accent" />
          </Link>
        </NavbarBrand>
        <NavbarContent>
          <NavbarLink asChild>
            <Link href="/">Home</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/showcase">Showcase</Link>
          </NavbarLink>
          <NavbarLink active href="#templates">Templates</NavbarLink>
          <NavbarLink asChild>
            <Link href="/docs">Docs</Link>
          </NavbarLink>
        </NavbarContent>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <Link href="/showcase#components">Browse Components</Link>
          </Button>
          <MobileNav
            title="Templates"
            description="Explore the gallery"
            links={[
              { label: "Home", href: "/" },
              { label: "Showcase", href: "/showcase" },
              { label: "Templates", href: "#templates" },
              { label: "Docs", href: "/docs" },
              { label: "Components", href: "/showcase#components" }
            ]}
            actions={[{ label: "Browse Components", href: "/showcase#components", variant: "outline" }]}
          />
        </div>
      </Navbar>

      {/* Hero Header */}
      <header className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-6xl font-extrabold font-heading tracking-tight mb-4"
        >
          Premium Website <br />
          <span className="bg-gradient-to-r from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent">
            Templates Collection
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-2xl mx-auto text-sm sm:text-base text-kush-muted leading-relaxed"
        >
          Fully realized page layouts using Kush UI components. Copy-paste code structure ready for your Next.js or Vite projects.
        </motion.p>
      </header>

      {/* Grid List */}
      <main id="templates" className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {templates.map((tpl, i) => (
            <motion.div
              key={tpl.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card hoverEffect variant="glass" className="h-full flex flex-col justify-between p-2">
                <div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="accent">{tpl.badge}</Badge>
                      <Layout className="h-4 w-4 text-kush-muted" />
                    </div>
                    <CardTitle className="text-2xl">{tpl.title}</CardTitle>
                    <CardDescription className="text-neutral-400 mt-2 text-sm leading-relaxed">
                      {tpl.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="flex flex-wrap gap-2">
                      {tpl.features.map((feat) => (
                        <span key={feat} className="text-[11px] font-mono bg-white/5 border border-white/[0.04] text-neutral-300 px-2.5 py-1 rounded-sm">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </div>
                <div className="p-6 pt-0 border-t border-white/[0.03] flex items-center justify-between mt-auto">
                  <Button asChild variant="glow" className="w-full justify-between">
                    <Link href={`/templates/${tpl.id}`}>
                      Live Preview Template
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
