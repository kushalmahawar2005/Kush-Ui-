"use client";

import * as React from "react";
import {
  Sparkles,
  Github,
  ArrowRight,
  Info,
  CheckCircle,
  AlertTriangle,
  Send,
  User,
  Settings,
  LogOut,
  Mail
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarLink,
  Badge,
  Input,
  Avatar,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  useToast,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  ShimmerText
} from "@kush-ui/core";
import { SignatureShowcase } from "../../components/SignatureShowcase";
import { MobileNav } from "../../components/MobileNav";

export default function ShowcasePage() {
  const { toast } = useToast();
  const [btnLoading, setBtnLoading] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [formError, setFormError] = React.useState("");
  const [waitlistLoading, setWaitlistLoading] = React.useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setFormError("Email is required");
      toast({
        title: "Submission failed",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }
    setFormError("");
    setWaitlistLoading(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, intent: "showcase" })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = typeof data?.error === "string" ? data.error : "Waitlist submission failed.";
        setFormError(message);
        toast({ title: "Submission failed", description: message, variant: "destructive" });
        return;
      }

      toast({
        title: "Success!",
        description: "You have been added to the waitlist.",
        variant: "success"
      });
      setEmail("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setFormError(message);
      toast({ title: "Submission failed", description: message, variant: "destructive" });
    } finally {
      setWaitlistLoading(false);
    }
  };

  const triggerToast = (type: "success" | "destructive" | "accent" | "default") => {
    const titles = {
      success: "Deployment completed",
      destructive: "Server error occurred",
      accent: "New updates available",
      default: "System notification"
    };

    const descs = {
      success: "Your static assets have been compiled and pushed to Vercel.",
      destructive: "Database connection failed unexpectedly. retrying in 5s...",
      accent: "We've added 3 new templates to the agency section.",
      default: "Standard log info: CPU usage at 42%."
    };

    toast({
      title: titles[type],
      description: descs[type],
      variant: type
    });
  };

  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden pb-20">
      <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[700px] md:w-[1000px] h-[500px] bg-kush-accent/12 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[350px] h-[350px] bg-kush-accent/6 blur-[120px] rounded-full pointer-events-none" />

      <Navbar>
        <NavbarBrand>
          <Link href="/" className="flex items-center gap-1.5">
            <span className="bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent font-heading font-extrabold tracking-wide">
              KUSH
            </span>
            <span className="text-kush-accent">UI</span>
          </Link>
        </NavbarBrand>
        <NavbarContent>
          <NavbarLink asChild>
            <Link href="/">Home</Link>
          </NavbarLink>
          <NavbarLink active asChild>
            <Link href="/showcase">Showcase</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/docs">Docs</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/templates">Templates</Link>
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
            title="Showcase"
            description="Explore live playgrounds"
            links={[
              { label: "Home", href: "/" },
              { label: "Showcase", href: "/showcase" },
              { label: "Signature", href: "#signature" },
              { label: "Components", href: "#components" },
              { label: "Templates section", href: "#templates" },
              { label: "Docs", href: "/docs" },
              { label: "Templates gallery", href: "/templates" }
            ]}
            actions={[
              { label: "Sign In", href: "/auth", variant: "glow" },
              { label: "GitHub", href: "https://github.com", external: true, variant: "outline" }
            ]}
          />
        </div>
      </Navbar>

      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-kush-accent/20 bg-kush-accent/5 text-xs font-semibold text-kush-accent font-sans mb-6 backdrop-blur-sm select-none"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Live playground - explore every interaction</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-heading tracking-tight leading-[1.05] mb-6"
        >
          <ShimmerText as="span" variant="chrome" className="block">
            Premium UI playground
          </ShimmerText>
          <ShimmerText as="span" variant="accent" className="block mt-1">
            for Kush UI
          </ShimmerText>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-kush-muted leading-relaxed mb-10 font-sans"
        >
          Interactive demos, signature effects, and real component behavior in one place. This is where the library
          comes alive.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button asChild variant="glow" size="lg" className="w-full sm:w-auto">
            <Link href="/docs/components">
              Browse Docs <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href="/templates">View Templates</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative mt-12"
        >
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-kush-accent/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-stretch text-left">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Card variant="glass" className="p-6 h-full">
                <div className="flex items-center justify-between">
                  <Badge variant="accent">Cinematic mode</Badge>
                  <span className="text-xs text-kush-muted">Live</span>
                </div>
                <ShimmerText as="h3" variant="chrome" className="text-2xl font-heading font-extrabold mt-4">
                  Motion-ready components
                </ShimmerText>
                <p className="text-sm text-kush-muted mt-3">
                  A premium system of spotlight cards, aurora borders, and magnetic interactions tuned for high-end product launches.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="rounded-lg border border-white/[0.08] bg-black/40 p-3">
                    <p className="text-[11px] uppercase tracking-wider text-kush-muted">Signature</p>
                    <p className="text-lg font-bold text-white">12 effects</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.08] bg-black/40 p-3">
                    <p className="text-[11px] uppercase tracking-wider text-kush-muted">Variants</p>
                    <p className="text-lg font-bold text-white">30+ primitives</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="glow" size="sm">
                    <Link href="/docs/components">Open docs</Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/templates">View templates</Link>
                  </Button>
                </div>
              </Card>
            </motion.div>

            <div className="grid gap-6">
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Card variant="glass" className="p-5">
                  <Badge variant="outline" className="text-[10px]">Drop 02</Badge>
                  <CardTitle className="text-lg mt-3">Shimmer headline kit</CardTitle>
                  <CardDescription className="mt-2">Chrome gradients, editorial line height, and glow accents.</CardDescription>
                </Card>
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Card variant="glass" className="p-5">
                  <Badge variant="outline" className="text-[10px]">Latest</Badge>
                  <CardTitle className="text-lg mt-3">Interactive menus</CardTitle>
                  <CardDescription className="mt-2">Smooth dropdowns, toasts, and modal focus management.</CardDescription>
                </Card>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <SignatureShowcase />
      </motion.div>

      <motion.section
        id="components"
        className="max-w-7xl mx-auto px-6 relative z-10 scroll-mt-24"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-3xl font-bold font-heading mb-2 text-white">Component Playground</h2>
          <p className="text-sm text-kush-muted max-w-lg">
            Interact with premium dark-first components live. Toggle modes, sizes, or trigger events.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <Card hoverEffect variant="glass">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Button & Badge System</CardTitle>
                    <CardDescription>All sizes, styles, and animation loops mapped natively.</CardDescription>
                  </div>
                  <Badge variant="accent">Core + Signature</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h5 className="text-xs font-semibold text-kush-muted uppercase tracking-wider mb-3">Button Variants</h5>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="solid">Solid Default</Button>
                    <Button variant="glow">Accent Glow</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost link</Button>
                    <Button variant="destructive">Destructive</Button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.04]">
                  <div>
                    <h5 className="text-xs font-semibold text-kush-muted uppercase tracking-wider mb-2">Sizes</h5>
                    <div className="flex items-center gap-3">
                      <Button size="sm" variant="outline">Small</Button>
                      <Button size="md" variant="outline">Medium</Button>
                      <Button size="lg" variant="outline">Large</Button>
                    </div>
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-kush-muted uppercase tracking-wider mb-2">Async Action</h5>
                    <Button
                      variant="glow"
                      loading={btnLoading}
                      onClick={() => {
                        setBtnLoading(true);
                        setTimeout(() => setBtnLoading(false), 2000);
                      }}
                    >
                      Click to Load
                    </Button>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.04]">
                  <h5 className="text-xs font-semibold text-kush-muted uppercase tracking-wider mb-3">Badge Variants (Hoverable)</h5>
                  <div className="flex flex-wrap gap-2.5">
                    <Badge variant="default" interactive>Default</Badge>
                    <Badge variant="outline" interactive>Outline</Badge>
                    <Badge variant="accent" interactive>Accent</Badge>
                    <Badge variant="success" interactive>Success</Badge>
                    <Badge variant="warning" interactive>Warning</Badge>
                    <Badge variant="destructive" interactive>Destructive</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card hoverEffect variant="glass">
              <CardHeader>
                <CardTitle>Interactive Tab layouts</CardTitle>
                <CardDescription>Switch themes or modes with fluid layout transitions.</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="pill-demo" variant="pill">
                  <div className="flex items-center justify-between mb-4">
                    <TabsList>
                      <TabsTrigger value="pill-demo">Pill Style</TabsTrigger>
                      <TabsTrigger value="underline-demo">Underline Style</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="pill-demo">
                    <div className="p-6 rounded-lg bg-kush-surface border border-kush-border text-neutral-300">
                      <h4 className="text-white font-semibold mb-2">Pill Active Indicator</h4>
                      <p className="text-sm text-kush-muted mb-4 leading-relaxed">
                        Pill indicator layout animates the background overlay with a spring physical motion, creating a modern floating card feel.
                      </p>
                      <code className="text-xs font-mono text-kush-accent block bg-black/40 p-3 rounded-md border border-white/[0.03]">
                        &lt;Tabs variant=&quot;pill&quot; defaultValue=&quot;...&quot;&gt;
                      </code>
                    </div>
                  </TabsContent>

                  <TabsContent value="underline-demo">
                    <div className="p-6 rounded-lg bg-kush-surface border border-kush-border text-neutral-300">
                      <h4 className="text-white font-semibold mb-2">Underline Indicator</h4>
                      <p className="text-sm text-kush-muted mb-4 leading-relaxed">
                        Perfect for header navigation, setting views, and settings drawers. Underline adjusts dimensions dynamically.
                      </p>
                      <code className="text-xs font-mono text-kush-accent block bg-black/40 p-3 rounded-md border border-white/[0.03]">
                        &lt;Tabs variant=&quot;underline&quot; defaultValue=&quot;...&quot;&gt;
                      </code>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Card hoverEffect variant="glass">
              <CardHeader>
                <CardTitle>Toast & Menu Systems</CardTitle>
                <CardDescription>Programmatic dialog triggers and menus.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h5 className="text-xs font-semibold text-kush-muted uppercase tracking-wider mb-2.5">Toast Alerts</h5>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="justify-start" onClick={() => triggerToast("success")}>
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-400 mr-1.5" /> Success
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start" onClick={() => triggerToast("destructive")}>
                      <AlertTriangle className="h-3.5 w-3.5 text-red-400 mr-1.5" /> Error
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start" onClick={() => triggerToast("accent")}>
                      <Info className="h-3.5 w-3.5 text-kush-accent mr-1.5" /> Info
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start" onClick={() => triggerToast("default")}>
                      <Info className="h-3.5 w-3.5 text-neutral-400 mr-1.5" /> Default
                    </Button>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between gap-3">
                  <div>
                    <h5 className="text-xs font-semibold text-kush-muted uppercase tracking-wider mb-2">Dropdown</h5>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">Actions Menu</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <User className="mr-2 h-4 w-4" /> Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Settings className="mr-2 h-4 w-4" /> Settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-400 focus:bg-red-950/40">
                          <LogOut className="mr-2 h-4 w-4" /> Sign Out
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-kush-muted uppercase tracking-wider mb-2">Dialog</h5>
                    <Button variant="outline" size="sm" onClick={() => setModalOpen(true)}>Open Modal</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card hoverEffect variant="glass">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar fallback="Kush Ui" size="md" />
                  <div>
                    <CardTitle className="text-base">Kush UI Core Waitlist</CardTitle>
                    <CardDescription>Join waitlist for future updates.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <Input
                    label="Email Address"
                    placeholder="name@company.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={formError}
                    leftIcon={<Mail className="h-4 w-4" />}
                  />
                  <Button type="submit" variant="glow" className="w-full">
                    Subscribe <Send className="h-3.5 w-3.5 ml-1.5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="templates"
        className="max-w-7xl mx-auto px-6 mt-20 relative z-10 scroll-mt-24"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-12 text-center md:text-left">
          <Badge variant="accent">Template previews</Badge>
          <h2 className="text-3xl font-bold font-heading mt-3 mb-2 text-white">Pre-built Website Templates</h2>
          <p className="text-sm text-kush-muted max-w-lg">
            Sleek, fully animated full-page website templates built on top of Kush UI components.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card hoverEffect variant="glass" className="flex flex-col justify-between p-2">
            <CardContent className="p-6">
              <span className="text-[10px] font-mono text-kush-accent uppercase tracking-wider">01 // SaaS Landing</span>
              <h3 className="text-2xl font-bold font-heading text-white mt-2 mb-3">Launchpad SaaS</h3>
              <p className="text-sm text-kush-muted leading-relaxed">
                Feature grids, monthly/annual animated pricing tiers, testimonial carousels, and input waitlists.
              </p>
            </CardContent>
            <CardFooter className="pt-0">
              <Button asChild variant="glow" className="w-full justify-between">
                <Link href="/templates/saas">
                  Preview SaaS Template <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card hoverEffect variant="glass" className="flex flex-col justify-between p-2">
            <CardContent className="p-6">
              <span className="text-[10px] font-mono text-kush-accent uppercase tracking-wider">02 // Creative Studio</span>
              <h3 className="text-2xl font-bold font-heading text-white mt-2 mb-3">Editorial Agency</h3>
              <p className="text-sm text-kush-muted leading-relaxed">
                Bold, high-contrast layouts for creative studios, designers, and portfolios. Interactive dialog project details.
              </p>
            </CardContent>
            <CardFooter className="pt-0">
              <Button asChild variant="glow" className="w-full justify-between">
                <Link href="/templates/agency">
                  Preview Agency Template <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card hoverEffect variant="glass" className="flex flex-col justify-between p-2">
            <CardContent className="p-6">
              <span className="text-[10px] font-mono text-kush-accent uppercase tracking-wider">03 // Product Analytics</span>
              <h3 className="text-2xl font-bold font-heading text-white mt-2 mb-3">SaaS Control Console</h3>
              <p className="text-sm text-kush-muted leading-relaxed">
                Premium product admin panel featuring statistics cards, sidebar drawers, and custom animated telemetry charts.
              </p>
            </CardContent>
            <CardFooter className="pt-0">
              <Button asChild variant="glow" className="w-full justify-between">
                <Link href="/templates/dashboard">
                  Preview Dashboard Template <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card hoverEffect variant="glass" className="flex flex-col justify-between p-2">
            <CardContent className="p-6">
              <span className="text-[10px] font-mono text-kush-accent uppercase tracking-wider">04 // Dev Platform</span>
              <h3 className="text-2xl font-bold font-heading text-white mt-2 mb-3">Developer SDK & CLI</h3>
              <p className="text-sm text-kush-muted leading-relaxed">
                Developer portal featuring code tab switches (JS/Python/Rust), terminal shell widgets, and CLI command charts.
              </p>
            </CardContent>
            <CardFooter className="pt-0">
              <Button asChild variant="glow" className="w-full justify-between">
                <Link href="/templates/dev-tool">
                  Preview Dev-Tool Template <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </motion.section>

      <section className="max-w-5xl mx-auto px-6 py-20 relative z-10 text-center">
        <Card variant="glass" className="p-8 border-kush-accent/20 bg-gradient-to-b from-kush-surface to-black/80 shadow-[0_0_50px_rgba(124,106,255,0.08)]">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading mb-3">Ready to build?</h2>
          <p className="text-sm text-kush-muted max-w-xl mx-auto mb-8">
            Jump into the docs or copy a template. Every interaction here maps to a real component you can ship today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="glow" className="w-full sm:w-auto">
              <Link href="/docs/installation">Start Installation</Link>
            </Button>
            <Button asChild variant="outline" className="w-full sm:w-auto">
              <Link href="/templates">Browse Templates</Link>
            </Button>
          </div>
        </Card>
      </section>

    </div>
  );
}
