"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Mail, Phone, MapPin, Globe, Sparkles, Send } from "lucide-react";
import { motion } from "framer-motion";
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Navbar, NavbarBrand, NavbarContent, NavbarLink, Badge, Input, useToast, Modal } from "@kush-ui/core";
import Link from "next/link";
import { MobileNav } from "../../../components/MobileNav";

export default function AgencyTemplate() {
  const { toast } = useToast();
  const [selectedProject, setSelectedProject] = React.useState<any>(null);

  const projects = [
    {
      title: "Veloce Brand Identity",
      category: "Creative Direction / Branding",
      desc: "Re-imagining a high-performance developer tools brand with sleek editorial prints and fluid interface design guides.",
      year: "2026",
      details: "Our work for Veloce involved auditing their brand communication design and executing a complete logo, print media, typography, and web application overhaul. The result was a 4x increase in conversion rate."
    },
    {
      title: "Neural Node Interfaces",
      category: "UX/UI Design & Frontend Development",
      desc: "Creating zero-latency web control panels for distributed machine learning systems and server farms.",
      year: "2026",
      details: "Neural Node required a highly responsive user experience to manage parallel GPU training processes. We designed and built a web app that visualizes CPU/GPU cores, bandwidth clusters, and active epochs dynamically."
    },
    {
      title: "Chronos Mobile Experience",
      category: "Product Design / Mobile App",
      desc: "Minimalist mobile calendar application emphasizing gesture controls and smooth timeline layouts.",
      year: "2025",
      details: "Chronos is an invite-only calendar utility designed for executives. We created a gesture-centric interface built entirely on smooth spring motion curves, reducing scheduling times to under 3 clicks."
    },
    {
      title: "Aura Spatial Hosting",
      category: "Web Application / 3D Graphics",
      desc: "Building interactive WebGL spatial environments showcasing properties, galleries, and events.",
      year: "2025",
      details: "Aura Hosting hosts virtual 3D storefronts for luxury brands. We developed a series of reusable React components that interface with WebGL engines to stream assets dynamically with zero drop in framerates."
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Our agency team will get back to you within 24 hours.",
      variant: "success"
    });
  };

  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden pb-20">
      {/* Background visual detail */}
      <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] bg-kush-accent/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-kush-accent/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <Navbar>
        <NavbarBrand>
          <Link href="/templates" className="flex items-center gap-1.5 font-heading font-extrabold tracking-wide text-white">
            <span>KUSH</span>
            <span className="text-kush-accent">AGENCY</span>
          </Link>
        </NavbarBrand>
        <NavbarContent>
          <NavbarLink href="#work">Work</NavbarLink>
          <NavbarLink href="#philosophy">Philosophy</NavbarLink>
          <NavbarLink href="#contact">Contact</NavbarLink>
        </NavbarContent>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/templates" className="hidden sm:flex items-center gap-1.5 text-xs text-kush-muted hover:text-white mr-3">
            <ArrowLeft className="h-4 w-4" /> Back to Templates
          </Link>
          <Button asChild variant="glow" size="sm" className="hidden sm:inline-flex">
            <a href="#contact">Start a Project</a>
          </Button>
          <MobileNav
            title="Agency"
            description="Navigate this template"
            links={[
              { label: "Back to Templates", href: "/templates" },
              { label: "Work", href: "#work" },
              { label: "Philosophy", href: "#philosophy" },
              { label: "Contact", href: "#contact" }
            ]}
            actions={[{ label: "Start a Project", href: "#contact", variant: "glow" }]}
          />
        </div>
      </Navbar>

      {/* Bold Editorial Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-28 pb-20 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-kush-accent/20 bg-kush-accent/5 text-[10px] uppercase font-bold tracking-widest text-kush-accent mb-8 select-none">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Award Winning Studio</span>
        </div>

        <h1 className="text-5xl sm:text-8xl font-black font-heading tracking-tight leading-[0.95] mb-8 uppercase text-left">
          We shape <br />
          <span className="bg-gradient-to-r from-white via-neutral-300 to-kush-accent bg-clip-text text-transparent">
            expressive
          </span> <br />
          digital products.
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16 pt-8 border-t border-white/[0.04] text-kush-muted text-sm sm:text-base leading-relaxed">
          <p>
            We are an editorial agency and creative design lab working at the intersection of branding, 
            UX/UI design, and robust frontend engineering. We partner with tech founders and product teams 
            to create memorable web platforms.
          </p>
          <p>
            We don&apos;t build cookie-cutter templates. Every layout, typography selection, and motion curve 
            is crafted from the ground up to reflect your brand&apos;s story and core attributes.
          </p>
        </div>
      </section>

      {/* Project Showcase Grid */}
      <section id="work" className="max-w-6xl mx-auto px-6 py-20 relative z-10 border-t border-white/[0.04] scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16">
          <div>
            <Badge variant="accent">Showcase</Badge>
            <h2 className="text-3xl sm:text-5xl font-black font-heading uppercase text-white mt-3">Selected Projects</h2>
          </div>
          <p className="text-xs text-kush-muted mt-2 sm:mt-0">Click on any card to read project case details.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelectedProject(proj)}
              className="cursor-pointer"
            >
              <Card hoverEffect variant="glass" className="p-2 h-full flex flex-col justify-between group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-center text-[10px] font-mono text-kush-muted mb-4 uppercase tracking-wider">
                    <span>{proj.category}</span>
                    <span>{proj.year}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-white group-hover:text-kush-accent transition-colors duration-300">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-neutral-400 mt-4 leading-relaxed">
                    {proj.desc}
                  </p>
                </CardContent>
                <div className="p-6 pt-0 mt-auto flex justify-between items-center text-xs text-kush-accent font-semibold group-hover:underline">
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="max-w-5xl mx-auto px-6 py-20 relative z-10 border-t border-white/[0.04] scroll-mt-20">
        <Badge variant="accent">Our Code</Badge>
        <h2 className="text-3xl sm:text-5xl font-black font-heading uppercase text-white mt-3 mb-12">How We Work</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="text-xs font-mono text-kush-accent">01 //</span>
            <h4 className="text-lg font-bold text-white mt-2 mb-3">Design Expressively</h4>
            <p className="text-xs text-kush-muted leading-relaxed">
              We reject boring layouts. Interfaces are meant to be felt. Bold colors, deep shadows, and editorial layouts drive attention.
            </p>
          </div>
          <div>
            <span className="text-xs font-mono text-kush-accent">02 //</span>
            <h4 className="text-lg font-bold text-white mt-2 mb-3">Animate Responsibly</h4>
            <p className="text-xs text-kush-muted leading-relaxed">
              Motion builds comprehension. We use spring curves to define interactions—hover feedback, page transitions, and card layouts.
            </p>
          </div>
          <div>
            <span className="text-xs font-mono text-kush-accent">03 //</span>
            <h4 className="text-lg font-bold text-white mt-2 mb-3">Engineer Robustly</h4>
            <p className="text-xs text-kush-muted leading-relaxed">
              No bloating. We build components directly in clean typescript with minimal abstractions so your sites scale flawlessly.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 relative z-10 border-t border-white/[0.04] scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left panel */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Badge variant="accent">Get in Touch</Badge>
              <h2 className="text-3xl sm:text-5xl font-black font-heading uppercase text-white mt-3 mb-6">Let&apos;s build together</h2>
              <p className="text-sm text-kush-muted leading-relaxed max-w-sm">
                Have a product launch, website design, or design system project in mind? We&apos;d love to connect.
              </p>
            </div>

            <div className="space-y-4 mt-8 lg:mt-0 text-xs text-neutral-300">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-kush-accent" />
                <span>hello@kush-ui-studio.dev</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-kush-accent" />
                <span>Bengaluru, India // Remote</span>
              </div>
            </div>
          </div>

          {/* Right form card */}
          <div className="lg:col-span-7">
            <Card variant="glass" className="p-8">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Name" placeholder="Kushal Mahawar" required />
                  <Input label="Email" placeholder="kushal@company.com" type="email" required />
                </div>
                <Input label="Project Budget" placeholder="$5,000 - $15,000" />
                <div className="flex flex-col gap-1.5 font-sans">
                  <label className="text-xs font-semibold uppercase tracking-wider text-kush-muted">Project Details</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about what you are building..."
                    className="w-full bg-kush-surface border border-kush-border rounded-md text-sm text-white p-4 focus:outline-none focus:border-kush-accent focus:shadow-[0_0_15px_rgba(124,106,255,0.15)] transition-all duration-300 placeholder:text-kush-muted/60"
                    required
                  />
                </div>
                <Button type="submit" variant="glow" className="w-full">
                  Send Inquiry <Send className="h-3.5 w-3.5 ml-1.5" />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      <Modal
        open={!!selectedProject}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
        title={selectedProject?.title}
        description={selectedProject?.category}
      >
        <div className="py-6 space-y-4 text-sm leading-relaxed text-neutral-300 font-sans">
          <p>{selectedProject?.details}</p>
          <div className="bg-white/5 border border-white/[0.04] p-4 rounded-md flex justify-between text-xs text-kush-muted">
            <div>
              <span className="block font-bold text-white mb-0.5">TIMELINE</span>
              <span>Q1 2026 (4 Weeks)</span>
            </div>
            <div>
              <span className="block font-bold text-white mb-0.5">CORE TECH</span>
              <span>Next.js, Radix, Tailwind v4</span>
            </div>
            <div>
              <span className="block font-bold text-white mb-0.5">ROLE</span>
              <span>UX design, Engineering</span>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 border-t border-white/[0.04] pt-4">
          <Button variant="outline" size="sm" onClick={() => setSelectedProject(null)}>Close</Button>
          <Button variant="glow" size="sm" onClick={() => {
            setSelectedProject(null);
            toast({ title: "Inquiry started", description: "Navigating to budget checklist...", variant: "default" });
          }}>Inquire budget</Button>
        </div>
      </Modal>
    </div>
  );
}
