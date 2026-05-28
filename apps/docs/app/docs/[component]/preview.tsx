"use client";

import {
  Button,
  SpotlightCard,
  HolographicCard,
  KineticText,
  MagneticButton,
  AuroraBorder,
  NoiseMesh,
  CountUp,
  SheetPanel,
  Badge
} from "@kush-ui/core";

export function ComponentPreview({ slug }: { slug: string }) {
  switch (slug) {
    case "button":
      return <Button variant="magnetic">Magnetic Button</Button>;
    case "spotlight-card":
      return (
        <SpotlightCard className="w-full max-w-sm min-h-[100px]">
          <p className="text-sm text-kush-muted">Move your cursor here</p>
        </SpotlightCard>
      );
    case "holographic-card":
      return (
        <HolographicCard className="w-full max-w-xs">
          <p className="text-white font-bold">Foil tilt</p>
        </HolographicCard>
      );
    case "kinetic-text":
      return <KineticText text="Kinetic type" variant="stagger" trigger="mount" />;
    case "magnetic-button":
      return <MagneticButton>Pull me</MagneticButton>;
    case "aurora-border":
      return (
        <AuroraBorder className="w-full max-w-xs">
          <div className="p-6 text-center text-sm text-kush-muted">Aurora ring</div>
        </AuroraBorder>
      );
    case "noise-mesh":
      return (
        <NoiseMesh className="w-full max-w-md h-24 rounded-xl">
          <span className="flex h-full items-center justify-center text-xs text-white/60">Noise mesh</span>
        </NoiseMesh>
      );
    case "count-up":
      return <CountUp to={12840} prefix="$" trigger="mount" className="text-3xl text-white" />;
    case "sheet":
      return (
        <SheetPanel
          trigger={<Button variant="outline" size="sm">Open sheet</Button>}
          title="Preview"
          description="Slide panel"
        >
          <p className="text-sm text-neutral-400">Sheet content</p>
        </SheetPanel>
      );
    case "kush-provider":
      return <Badge variant="success">Configured in root layout</Badge>;
    default:
      return <span className="text-kush-muted text-sm">Preview coming soon</span>;
  }
}
