export interface ComponentDocEntry {
  slug: string;
  name: string;
  category: "primitives" | "signature" | "motion" | "layout" | "effects";
  description: string;
  importLine: string;
}

export const componentRegistry: ComponentDocEntry[] = [
  { slug: "button", name: "Button", category: "primitives", description: "Solid, glow, outline, ghost, destructive, and magnetic variants.", importLine: "import { Button } from '@kush-ui/core'" },
  { slug: "spotlight-card", name: "SpotlightCard", category: "signature", description: "Mouse-tracking radial spotlight inside the card.", importLine: "import { SpotlightCard } from '@kush-ui/core'" },
  { slug: "holographic-card", name: "HolographicCard", category: "signature", description: "3D tilt with rainbow foil overlay.", importLine: "import { HolographicCard } from '@kush-ui/core'" },
  { slug: "kinetic-text", name: "KineticText", category: "motion", description: "Per-character kinetic typography.", importLine: "import { KineticText } from '@kush-ui/core'" },
  { slug: "magnetic-button", name: "MagneticButton", category: "signature", description: "Cursor attraction physics.", importLine: "import { MagneticButton } from '@kush-ui/core'" },
  { slug: "aurora-border", name: "AuroraBorder", category: "effects", description: "Rotating conic gradient border.", importLine: "import { AuroraBorder } from '@kush-ui/core'" },
  { slug: "noise-mesh", name: "NoiseMesh", category: "effects", description: "Animated gradient mesh background with grain.", importLine: "import { NoiseMesh } from '@kush-ui/core'" },
  { slug: "count-up", name: "CountUp", category: "motion", description: "Scroll-triggered animated counter.", importLine: "import { CountUp } from '@kush-ui/core'" },
  { slug: "sheet", name: "Sheet", category: "primitives", description: "Slide-over panel with spring physics.", importLine: "import { SheetPanel } from '@kush-ui/core'" },
  { slug: "kush-provider", name: "KushProvider", category: "primitives", description: "Lenis scroll, grain, toast, tooltip setup.", importLine: "import { KushProvider } from '@kush-ui/core'" }
];

export function getComponentBySlug(slug: string) {
  return componentRegistry.find((c) => c.slug === slug);
}
