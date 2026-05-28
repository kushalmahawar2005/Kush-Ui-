"use client";

import * as React from "react";
import {
  Sparkles,
  Zap,
  Layers,
  Code,
  Palette,
  Command,
  Home,
  Settings,
  User,
  Mail
} from "lucide-react";
import {
  SpotlightCard,
  ShimmerText,
  MagneticButton,
  Marquee,
  BentoGrid,
  BentoItem,
  AuroraBorder,
  RevealText,
  Switch,
  Checkbox,
  Textarea,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Skeleton,
  Progress,
  Separator,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  SheetPanel,
  Dock,
  Kbd,
  OrbitalGlow,
  Button,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@kush-ui/core";

const marqueeItems = ["KUSH UI", "SPOTLIGHT", "AURORA", "MAGNETIC", "BENTO", "ORBITAL", "SHIMMER"];

export function SignatureShowcase() {
  const [progress, setProgress] = React.useState(42);
  const [glowMode, setGlowMode] = React.useState(true);

  React.useEffect(() => {
    const t = setInterval(() => {
      setProgress((p) => (p >= 100 ? 12 : p + 7));
    }, 1200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="signature" className="max-w-7xl mx-auto px-6 mt-24 relative z-10 scroll-mt-24">
      <div className="mb-14 text-center">
        <Badge variant="accent" interactive className="mb-4">
          Signature Collection — Only on Kush UI
        </Badge>
        <RevealText
          text="Effects you have never shipped before"
          className="text-3xl sm:text-5xl justify-center"
        />
        <p className="mt-4 text-sm text-kush-muted max-w-xl mx-auto">
          Mouse-tracking spotlights, magnetic physics, aurora borders, orbital glow, bento grids, and cinematic type —
          built for interfaces that feel impossible.
        </p>
      </div>

      <Marquee speed="normal" className="mb-16 py-2">
        {marqueeItems.map((word) => (
          <span
            key={word}
            className="text-sm font-mono font-bold tracking-[0.2em] text-white/20 hover:text-kush-accent/80 transition-colors px-2"
          >
            {word}
          </span>
        ))}
      </Marquee>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <SpotlightCard className="min-h-[220px]">
          <h3 className="text-lg font-bold text-white mb-2">Spotlight Card</h3>
          <p className="text-sm text-kush-muted leading-relaxed">
            Move your cursor — a live radial spotlight follows you inside the card. No other library ships this as a
            first-class primitive.
          </p>
          <div className="mt-6 flex gap-2">
            <Badge variant="accent" interactive>
              Live tracking
            </Badge>
            <Badge variant="outline" interactive>
              CSS variables
            </Badge>
          </div>
        </SpotlightCard>

        <AuroraBorder speed="normal" className="min-h-[220px]">
          <div className="p-6">
            <ShimmerText as="h3" variant="chrome" className="text-2xl font-heading font-extrabold mb-2">
              Aurora Border + Shimmer
            </ShimmerText>
            <p className="text-sm text-kush-muted">
              Conic gradient ring rotates around your content — pair with shimmer headlines for editorial SaaS heroes.
            </p>
          </div>
        </AuroraBorder>
      </div>

      <div className="flex flex-col items-center gap-8 mb-16 py-8">
        <OrbitalGlow size={220} speed="normal">
          <ShimmerText as="span" variant="accent" className="text-4xl font-heading font-black">
            ORBITAL
          </ShimmerText>
          <span className="text-[10px] font-mono text-kush-muted mt-1 uppercase tracking-widest">Glow core</span>
        </OrbitalGlow>
        <MagneticButton strength={0.4}>Feel the magnetic pull</MagneticButton>
        <p className="text-xs text-kush-muted flex items-center gap-2">
          Shortcut preview <Kbd keys={["⌘", "K"]} variant="accent" />
        </p>
      </div>

      <BentoGrid columns={3} className="mb-16">
        <BentoItem colSpan={2} featured>
          <Zap className="h-6 w-6 text-kush-accent mb-3" />
          <h4 className="font-bold text-white text-lg">Bento Featured</h4>
          <p className="text-sm text-kush-muted mt-2">Asymmetric grids with spring hover — perfect for product marketing.</p>
        </BentoItem>
        <BentoItem>
          <Layers className="h-5 w-5 text-kush-accent mb-2" />
          <h4 className="font-semibold text-white">Composable</h4>
          <p className="text-xs text-kush-muted mt-1">colSpan & rowSpan props</p>
        </BentoItem>
        <BentoItem>
          <Code className="h-5 w-5 text-kush-accent mb-2" />
          <h4 className="font-semibold text-white">Dev-first</h4>
        </BentoItem>
        <BentoItem colSpan={2}>
          <Palette className="h-5 w-5 text-kush-accent mb-2" />
          <h4 className="font-semibold text-white">Dark-native tokens</h4>
          <Progress value={progress} showLabel variant="gradient" className="mt-4 max-w-md" />
        </BentoItem>
      </BentoGrid>

      <Separator variant="gradient" label="Form & utility primitives" className="mb-10" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        <Card variant="glass" className="p-6 space-y-4">
          <CardTitle className="text-base">Controls</CardTitle>
          <Switch label="Glow mode" checked={glowMode} onCheckedChange={setGlowMode} />
          <Checkbox label="Enable beta features" defaultChecked />
          <Select defaultValue="pro">
            <SelectTrigger label="Plan">
              <SelectValue placeholder="Select plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="starter">Starter</SelectItem>
              <SelectItem value="pro">Pro</SelectItem>
              <SelectItem value="enterprise">Enterprise</SelectItem>
            </SelectContent>
          </Select>
        </Card>

        <Card variant="glass" className="p-6">
          <Textarea
            label="Vision"
            placeholder="Describe the interface nobody has seen yet..."
            showCount
            maxLength={200}
          />
        </Card>

        <Card variant="glass" className="p-6 space-y-4">
          <CardTitle className="text-base">Feedback</CardTitle>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm">
                Hover tooltip
              </Button>
            </TooltipTrigger>
            <TooltipContent variant="accent">Kush accent glow tooltip</TooltipContent>
          </Tooltip>
          <Skeleton variant="text" />
          <Skeleton variant="text" className="max-w-[60%]" />
          <Skeleton variant="circular" className="h-10 w-10" />
          <SheetPanel
            side="right"
            title="Command palette"
            description="Slide-over with spring physics"
            trigger={
              <Button variant="glow" size="sm" className="w-full">
                Open Sheet
              </Button>
            }
          >
            <p className="text-sm text-neutral-400 mb-4">Side panels that feel native to macOS — but darker.</p>
            <Kbd keys={["⌘", "⇧", "P"]} />
          </SheetPanel>
        </Card>
      </div>

      <Card variant="glass" className="p-6 mb-16">
        <CardHeader className="p-0 pb-4">
          <CardTitle>Accordion + Dock</CardTitle>
          <CardDescription>macOS dock magnification + premium FAQ accordion</CardDescription>
        </CardHeader>
        <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start">
          <Accordion type="single" collapsible className="flex-1 w-full">
            <AccordionItem value="1">
              <AccordionTrigger>Why is Kush UI different?</AccordionTrigger>
              <AccordionContent>
                We ship signature motion primitives — spotlight, aurora, magnetic, orbital — not just recolored shadcn.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="2">
              <AccordionTrigger>Can I use this in production?</AccordionTrigger>
              <AccordionContent>
                Core builds to ESM with TypeScript. Copy components or import from @kush-ui/core in your monorepo.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Dock
            items={[
              { id: "home", icon: <Home className="h-5 w-5" />, label: "Home", active: true },
              { id: "user", icon: <User className="h-5 w-5" />, label: "Profile" },
              { id: "mail", icon: <Mail className="h-5 w-5" />, label: "Inbox" },
              { id: "settings", icon: <Settings className="h-5 w-5" />, label: "Settings" },
              { id: "cmd", icon: <Command className="h-5 w-5" />, label: "Commands" }
            ]}
          />
        </div>
      </Card>
    </section>
  );
}
