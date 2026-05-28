"use client";

import * as React from "react";
import {
  Sparkles,
  Github,
  ArrowRight,
  Terminal,
  Layout,
  Cpu,
  Layers,
  Sparkle
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarLink,
  Badge,
  ShimmerText,
  NoiseMesh,
  KineticText,
  HolographicCard,
  CountUp,
  LiquidButton,
  AuroraBorder
} from "@kush-ui/core";
import { MobileNav } from "../components/MobileNav";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden pb-20">
      {/* Decorative Gradients */}
      <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[600px] md:w-[1000px] h-[500px] bg-kush-accent/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[300px] h-[300px] bg-kush-accent/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Navbar Component */}
      <Navbar>
        <NavbarBrand>
          <Link href="/" className="flex items-center gap-1.5">
            <span className="bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent font-heading font-extrabold tracking-wide">
              KUSH
            </span>
            <span className="text-kush-accent">UI</span>
            <span className="w-1.5 h-1.5 rounded-full bg-kush-accent animate-pulse ml-0.5" />
          </Link>
        </NavbarBrand>
        <NavbarContent>
          <NavbarLink active asChild>
            <Link href="/">Home</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/showcase">Showcase</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/templates">Templates</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/docs">Docs</Link>
          </NavbarLink>
        </NavbarContent>
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-kush-muted hover:text-white transition-colors duration-200 hidden sm:inline-flex"
          >
            <Github className="h-5 w-5" />
          </a>
          <Button asChild variant="glow" size="sm" className="hidden sm:inline-flex">
            <Link href="/auth">Sign In</Link>
          </Button>
          <MobileNav
            title="Kush UI"
            description="Navigate the library"
            links={[
              { label: "Home", href: "/" },
              { label: "Showcase", href: "/showcase" },
              { label: "Signature", href: "/showcase#signature" },
              { label: "Components", href: "/showcase#components" },
              { label: "Templates", href: "/templates" },
              { label: "Docs", href: "/docs" }
            ]}
            actions={[
              { label: "Sign In", href: "/auth", variant: "glow" },
              { label: "GitHub", href: "https://github.com", external: true, variant: "outline" }
            ]}
          />
        </div>
      </Navbar>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 sm:pt-20 pb-24 relative z-10">
        <NoiseMesh className="rounded-2xl border border-white/[0.06] bg-kush-surface/30 overflow-hidden">
          <div className="relative px-6 py-16 sm:px-10 sm:py-20">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_circle_at_50%_20%,rgba(124,106,255,0.18),transparent_60%)]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-kush-accent/20 bg-kush-accent/5 text-xs font-semibold text-kush-accent font-body mb-6 backdrop-blur-sm select-none"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Signature motion primitives + dark-first design</span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className="mb-6"
                >
                  <ShimmerText as="div" variant="chrome" className="text-4xl sm:text-6xl font-heading font-black tracking-tight leading-[1.05]">
                    <KineticText text="Interfaces that feel" variant="split-reveal" trigger="mount" />
                  </ShimmerText>
                  <ShimmerText as="div" variant="accent" className="text-4xl sm:text-6xl font-heading font-black tracking-tight leading-[1.05] mt-1">
                    <KineticText text="impossible." variant="stagger" trigger="mount" />
                  </ShimmerText>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16 }}
                  className="max-w-xl text-sm sm:text-base text-kush-muted leading-relaxed mb-10 font-body"
                >
                  Kush UI is a premium React library built for teams who care about craft: spotlight cards, magnetic physics,
                  aurora borders, kinetic typography, and cinematic layouts — ready for production.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.24 }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
                >
                  <LiquidButton
                    className="w-full sm:w-auto"
                    onClick={() => (window.location.href = "/docs/installation")}
                  >
                    Get started <ArrowRight className="h-4 w-4 ml-2" />
                  </LiquidButton>
                  <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                    <Link href="/docs/components">Browse components</Link>
                  </Button>
                </motion.div>

                <div className="mt-12 grid grid-cols-3 gap-4 max-w-xl">
                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-kush-muted">Components</div>
                    <div className="mt-2 text-2xl sm:text-3xl font-heading font-extrabold text-white">
                      <CountUp to={32} trigger="mount" />
                      <span className="text-kush-accent">+</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-kush-muted">Templates</div>
                    <div className="mt-2 text-2xl sm:text-3xl font-heading font-extrabold text-white">
                      <CountUp to={4} trigger="mount" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-kush-muted">Motion</div>
                    <div className="mt-2 text-2xl sm:text-3xl font-heading font-extrabold text-white">
                      <CountUp to={11} trigger="mount" />
                      <span className="text-kush-muted">ms</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative">
                  <div className="absolute -top-8 -left-8 h-40 w-40 bg-kush-accent/10 blur-[70px] rounded-full" />
                  <AuroraBorder className="rounded-2xl">
                    <HolographicCard className="w-full">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkle className="h-4 w-4 text-kush-accent" />
                            <span className="text-xs font-mono tracking-widest text-kush-muted uppercase">Signature</span>
                          </div>
                          <h3 className="text-xl font-heading font-extrabold text-white leading-tight">
                            Spotlight + Holographic + Kinetic
                          </h3>
                          <p className="text-sm text-kush-muted mt-2">
                            Built to make people stop scrolling.
                          </p>
                        </div>
                        <Badge variant="accent" className="shrink-0">Beta</Badge>
                      </div>
                    </HolographicCard>
                  </AuroraBorder>

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <Card variant="glass" className="p-5">
                      <div className="flex items-center gap-2 text-xs text-kush-muted font-mono uppercase tracking-widest">
                        <Terminal className="h-4 w-4" /> Install
                      </div>
                      <div className="mt-3 rounded-lg border border-white/10 bg-black/40 p-3 font-mono text-[11px] text-neutral-200 overflow-x-auto">
                        pnpm add @kush-ui/core
                      </div>
                    </Card>
                    <Card variant="glass" className="p-5">
                      <div className="flex items-center gap-2 text-xs text-kush-muted font-mono uppercase tracking-widest">
                        <Sparkles className="h-4 w-4" /> Demo
                      </div>
                      <Button asChild variant="glow" size="sm" className="mt-3 w-full justify-between">
                        <Link href="/showcase">
                          Open showcase <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </NoiseMesh>
      </section>

      {/* Feature Strip */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-y border-white/[0.04] bg-kush-surface/10 backdrop-blur-xs relative z-10 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-kush-surface border border-kush-border text-kush-accent shrink-0">
              <Terminal className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Copy & Paste</h4>
              <p className="text-xs text-kush-muted">Drop production-ready components straight into your app.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-kush-surface border border-kush-border text-kush-accent shrink-0">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Tailwind CSS v4</h4>
              <p className="text-xs text-kush-muted">Optimized for compiling with the latest Tailwind engines.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-kush-surface border border-kush-border text-kush-accent shrink-0">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Framer Motion</h4>
              <p className="text-xs text-kush-muted">Ultra-fluid spring physics animations pre-built on each tag.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-kush-surface border border-kush-border text-kush-accent shrink-0">
              <Layout className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Radix Primitives</h4>
              <p className="text-xs text-kush-muted">100% accessible, fully compliant keyboard control built-in.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <Badge variant="accent" className="mb-3">Quickstart</Badge>
            <h2 className="text-3xl font-bold font-heading text-white mb-2">Build with Kush UI</h2>
            <p className="text-sm text-kush-muted max-w-xl">
              Jump into installation, browse docs, or open the live playground for interactive demos.
            </p>
          </div>
          <Button asChild variant="glow" className="w-full sm:w-auto">
            <Link href="/showcase">Open Showcase</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card hoverEffect variant="glass" className="h-full">
            <CardHeader>
              <CardTitle>Installation</CardTitle>
              <CardDescription>Set up KushProvider, Tailwind v4, and core styles in minutes.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href="/docs/installation">Read setup guide</Link>
              </Button>
            </CardFooter>
          </Card>
          <Card hoverEffect variant="glass" className="h-full">
            <CardHeader>
              <CardTitle>Component docs</CardTitle>
              <CardDescription>Browse primitives, signature effects, motion systems, and layouts.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href="/docs/components">Browse components</Link>
              </Button>
            </CardFooter>
          </Card>
          <Card hoverEffect variant="glass" className="h-full">
            <CardHeader>
              <CardTitle>Templates</CardTitle>
              <CardDescription>Full-page layouts that show how components ship together.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href="/templates">View templates</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <Badge variant="outline" className="mb-3">Signature</Badge>
            <h2 className="text-3xl font-bold font-heading text-white mb-2">Signature effects, not generic UI</h2>
            <p className="text-sm text-kush-muted max-w-xl">
              Spotlight tracking, aurora borders, and magnetic physics that make your UI feel alive.
            </p>
          </div>
          <Button asChild variant="glow" className="w-full sm:w-auto">
            <Link href="/showcase#signature">Explore signature</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card hoverEffect variant="glass" className="p-6">
            <Badge variant="accent" className="mb-3">Spotlight</Badge>
            <CardTitle className="text-lg">Live cursor tracking</CardTitle>
            <CardDescription className="mt-2">Reactive radial highlights built for premium product cards.</CardDescription>
          </Card>
          <Card hoverEffect variant="glass" className="p-6">
            <Badge variant="accent" className="mb-3">Aurora</Badge>
            <CardTitle className="text-lg">Rotating conic borders</CardTitle>
            <CardDescription className="mt-2">Cinematic glow rings that frame headlines and CTAs.</CardDescription>
          </Card>
          <Card hoverEffect variant="glass" className="p-6">
            <Badge variant="accent" className="mb-3">Magnetic</Badge>
            <CardTitle className="text-lg">Physics-based buttons</CardTitle>
            <CardDescription className="mt-2">Subtle magnetic pull that rewards interaction and focus.</CardDescription>
          </Card>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20 relative z-10 text-center">
        <Card variant="glass" className="p-8 border-kush-accent/20 bg-gradient-to-b from-kush-surface to-black/80 shadow-[0_0_50px_rgba(124,106,255,0.08)]">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading mb-3">Make your UI feel expensive</h2>
          <p className="text-sm text-kush-muted max-w-xl mx-auto mb-8">
            Everything you see is already built. Copy the code, ship the experience, and keep it fast.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="glow" className="w-full sm:w-auto">
              <Link href="/showcase">Explore the playground</Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href="/docs">Read the docs</Link>
            </Button>
          </div>
        </Card>
      </section>

    </div>
  );
}
