"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Star, Zap, Cpu, Shield, Globe, Award, Sparkles, MessageSquare, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Navbar, NavbarBrand, NavbarContent, NavbarLink, Badge, Input, useToast } from "@kush-ui/core";
import Link from "next/link";
import { MobileNav } from "../../../components/MobileNav";

export default function SaasTemplate() {
  const { toast } = useToast();
  const [billingPeriod, setBillingPeriod] = React.useState<"monthly" | "yearly">("monthly");
  const [email, setEmail] = React.useState("");

  const handleDeploy = () => {
    toast({
      title: "Deploying...",
      description: "Pushing build registers to POP endpoints...",
      variant: "success"
    });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Validation error",
        description: "Please enter your email address to continue.",
        variant: "destructive"
      });
      return;
    }
    toast({
      title: "Waitlist joined!",
      description: "We've registered your email for priority beta access.",
      variant: "success"
    });
    setEmail("");
  };

  const features = [
    {
      icon: <Zap className="h-5 w-5 text-kush-accent" />,
      title: "Real-time sync",
      desc: "Instant synchronization with globally distributed DB clusters. High concurrency, zero lag."
    },
    {
      icon: <Cpu className="h-5 w-5 text-kush-accent" />,
      title: "AI-Powered Autocompile",
      desc: "Optimized pipelines compiled dynamically via LLMs to keep your build footprints extremely small."
    },
    {
      icon: <Shield className="h-5 w-5 text-kush-accent" />,
      title: "Enterprise Shield",
      desc: "Military-grade end-to-end encryption. SOC2 compliant, automatic DDOS mitigation built-in."
    },
    {
      icon: <Globe className="h-5 w-5 text-kush-accent" />,
      title: "Edge Deployments",
      desc: "Deploy files instantly to over 280+ POPs around the world. Speed metrics prioritized automatically."
    }
  ];

  const pricing = [
    {
      name: "Starter",
      desc: "Ideal for hackers, side projects, and early stage MVPs.",
      price: { monthly: 19, yearly: 15 },
      features: ["5 Projects", "50GB Edge Bandwidth", "Community Support", "Basic Analytics"],
      popular: false
    },
    {
      name: "Pro",
      desc: "Best for growing startups, SaaS companies and dev teams.",
      price: { monthly: 49, yearly: 39 },
      features: ["Unlimited Projects", "500GB Edge Bandwidth", "24/7 Priority Support", "Advanced Analytics", "Custom Domain Maps", "E2E TLS Enforced"],
      popular: true
    },
    {
      name: "Enterprise",
      desc: "For institutions requiring SLA guarantees, custom configs.",
      price: { monthly: 149, yearly: 119 },
      features: ["Custom SLA agreements", "Unlimited Edge Bandwidth", "Dedicated Account Manager", "SSO & SAML Login Integration", "Audit Logs Export", "Dedicated DB Clusters"],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CTO at Veloce",
      avatar: "SJ",
      text: "Kush UI components helped us ship our dashboard in 4 days. The glassmorphism and motion spring details are stunning."
    },
    {
      name: "Marcus Vance",
      role: "Lead Designer at Linearize",
      avatar: "MV",
      text: "The dark-first aesthetics are so clean. Finally a library that doesn't look like generic Tailwind templates."
    },
    {
      name: "Aisha Rahman",
      role: "Founder at EdgeNode",
      avatar: "AR",
      text: "Developer experience is 10/10. Points directly to source typescript files. Dynamic compilation works like magic."
    }
  ];

  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden pb-20">
      {/* SaaS mesh glow */}
      <div className="absolute top-[-5%] left-[30%] w-[700px] h-[500px] bg-kush-accent/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-kush-accent/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <Navbar>
        <NavbarBrand>
          <Link href="/templates" className="flex items-center gap-1.5 font-heading font-extrabold tracking-wide text-white">
            <span>KUSH</span>
            <span className="text-kush-accent">UI</span>
          </Link>
        </NavbarBrand>
        <NavbarContent>
          <NavbarLink href="#features">Features</NavbarLink>
          <NavbarLink href="#pricing">Pricing</NavbarLink>
          <NavbarLink href="#testimonials">Testimonials</NavbarLink>
        </NavbarContent>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/templates" className="hidden sm:flex items-center gap-1.5 text-xs text-kush-muted hover:text-white mr-3">
            <ArrowLeft className="h-4 w-4" /> Back to Templates
          </Link>
          <Button variant="glow" size="sm" className="hidden sm:inline-flex" onClick={handleDeploy}>Deploy App</Button>
          <MobileNav
            title="SaaS"
            description="Navigate this template"
            links={[
              { label: "Back to Templates", href: "/templates" },
              { label: "Features", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "Testimonials", href: "#testimonials" }
            ]}
            actions={[{ label: "Deploy App", onClick: handleDeploy, variant: "glow" }]}
          />
        </div>
      </Navbar>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-20 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.06] bg-white/5 text-xs font-semibold text-neutral-300 font-sans mb-6">
          <Sparkles className="h-3.5 w-3.5 text-kush-accent animate-pulse" />
          <span>V2.0 Core Engines Live</span>
        </div>

        <h1 className="text-4xl sm:text-7xl font-extrabold font-heading tracking-tight leading-[1.05] mb-6">
          Speed up your workflow. <br />
          <span className="bg-gradient-to-r from-white via-neutral-100 to-kush-accent bg-clip-text text-transparent">
            Launch instantly on Edge.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-kush-muted leading-relaxed mb-10">
          The serverless database platform built for high-performance apps. Zero server configs, 
          instant scalability, and edge latency optimization out of the box.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Button variant="glow" size="lg" className="w-full sm:w-auto" onClick={() => toast({ title: "Redirecting...", description: "Connecting OAuth provider...", variant: "default" })}>
            Start Free Trial <ArrowRight className="h-4 w-4" />
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <a href="#features">
              Read Docs
            </a>
          </Button>
        </div>

        {/* Hero Mockup Graphic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card variant="glass" className="p-1 border-white/[0.08] shadow-[0_24px_50px_rgba(0,0,0,0.8)]">
            <div className="bg-black/80 rounded-lg p-6 text-left font-mono text-xs text-neutral-400 border border-white/[0.04] h-[300px] overflow-hidden">
              <div className="flex items-center gap-1.5 mb-4 border-b border-white/[0.06] pb-3">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-[10px] text-kush-muted ml-3">kush-deploy --prod</span>
              </div>
              <p className="text-white">▲ Edge Deploy started ...</p>
              <p className="text-neutral-500">Scanning workspace dependencies ...</p>
              <p className="text-emerald-400">✓ Resolved packages in 0.4s</p>
              <p className="text-neutral-500">Bundling static components ...</p>
              <p className="text-white">✓ Created static router paths</p>
              <p className="text-neutral-500">Deploying bundle to POP locations ...</p>
              <p className="text-kush-accent">Edge POPs: SGP, BLR, LHR, FRA, SFO, CDG</p>
              <p className="text-emerald-400 font-bold mt-4">✓ Deployment Successful! Latency: 9ms</p>
              <p className="text-neutral-500">Live URL: https://kush-ui-edge.dev</p>
            </div>
          </Card>
        </motion.div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20 relative z-10 border-t border-white/[0.04] scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="accent">Features</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white mt-3 mb-4">Engineered for Dev Teams</h2>
          <p className="text-sm text-kush-muted">Everything you need to compile, verify, and host web interfaces globally.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <Card hoverEffect key={i} variant="glass" className="p-2">
              <CardHeader>
                <div className="p-2.5 bg-white/5 border border-white/[0.04] rounded-md w-fit mb-3 text-kush-accent">
                  {feat.icon}
                </div>
                <CardTitle className="text-lg">{feat.title}</CardTitle>
                <CardDescription className="text-neutral-400 text-sm mt-2 leading-relaxed">
                  {feat.desc}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-20 relative z-10 border-t border-white/[0.04] scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="accent">Pricing</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white mt-3 mb-4">Flexible Scale Billing</h2>
          <p className="text-sm text-kush-muted mb-8">Pay only for what you build. Lock in 20% discount on yearly plans.</p>

          {/* Toggle buttons */}
          <div className="inline-flex p-1 bg-kush-surface border border-kush-border rounded-lg select-none">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-all ${billingPeriod === "monthly" ? "bg-white/10 text-white border border-white/[0.04]" : "text-kush-muted hover:text-neutral-300"}`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-all ${billingPeriod === "yearly" ? "bg-white/10 text-white border border-white/[0.04]" : "text-kush-muted hover:text-neutral-300"}`}
            >
              Yearly Billing
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricing.map((tier, i) => {
            const price = billingPeriod === "monthly" ? tier.price.monthly : tier.price.yearly;
            return (
              <Card
                hoverEffect
                key={i}
                variant={tier.popular ? "glass" : "default"}
                className={`flex flex-col justify-between h-full p-2 relative ${tier.popular ? "border-kush-accent shadow-[0_0_30px_rgba(124,106,255,0.1)]" : ""}`}
              >
                {tier.popular && (
                  <span className="absolute -top-3.5 right-6 text-[10px] font-bold uppercase tracking-widest bg-kush-accent text-white px-3 py-1 rounded-full border border-kush-accent">
                    Most Popular
                  </span>
                )}
                <div>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    <CardDescription className="text-sm text-neutral-400 mt-1">{tier.desc}</CardDescription>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-extrabold font-heading text-white">${price}</span>
                      <span className="text-xs text-kush-muted">/ month</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6 border-t border-white/[0.03] pt-4">
                    <ul className="space-y-3">
                      {tier.features.map((feat, index) => (
                        <li key={index} className="flex items-center gap-2 text-xs text-neutral-300">
                          <CheckCircle2 className="h-4 w-4 text-kush-accent shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
                <div className="p-6 pt-0 mt-auto">
                  <Button variant={tier.popular ? "glow" : "outline"} className="w-full" onClick={() => toast({ title: `${tier.name} selected`, description: `Redirecting to payment gateway...`, variant: "success" })}>
                    Choose Plan
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-6xl mx-auto px-6 py-20 relative z-10 border-t border-white/[0.04] scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="accent">Testimonials</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white mt-3 mb-4">Trusted by Devs Globally</h2>
          <p className="text-sm text-kush-muted">Read feedback from builders compiling interfaces with Kush UI templates.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, i) => (
            <Card hoverEffect key={i} variant="glass" className="p-6">
              <div className="flex items-center gap-1.5 text-amber-500 mb-4">
                {[...Array(5)].map((_, index) => <Star key={index} className="h-4 w-4 fill-amber-500" />)}
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed mb-6 font-sans italic">
                &ldquo;{test.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.04] mt-auto">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-kush-surface to-kush-accent/30 flex items-center justify-center font-bold text-xs text-white">
                  {test.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white leading-none">{test.name}</h4>
                  <span className="text-[10px] text-kush-muted">{test.role}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Footer Form */}
      <section className="max-w-4xl mx-auto px-6 py-20 relative z-10 text-center">
        <Card variant="glass" className="p-8 border-kush-accent/20 bg-gradient-to-b from-kush-surface to-black/80 shadow-[0_0_50px_rgba(124,106,255,0.08)]">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading mb-3">Join the Future of Web</h2>
          <p className="text-sm text-kush-muted max-w-lg mx-auto mb-8">
            Register your email to secure early-bird access to SaaS hosting plans, CLI devkits, and upcoming components.
          </p>
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              leftIcon={<Mail className="h-4 w-4" />}
            />
            <Button type="submit" variant="glow" className="shrink-0 h-11">
              Join Waitlist
            </Button>
          </form>
        </Card>
      </section>
    </div>
  );
}
