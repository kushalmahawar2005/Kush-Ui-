import Link from "next/link";
import { Badge, Card, CardHeader, CardTitle, CardDescription, CardContent } from "@kush-ui/core";

export default function DocsHomePage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-2xl">
        <Badge variant="accent" className="mb-4">Documentation</Badge>
        <h1 className="text-4xl font-heading font-extrabold text-white mb-4">Kush UI Docs</h1>
        <p className="text-kush-muted leading-relaxed">
          Dark-first React components with signature motion primitives. Start with installation, browse the
          component index, or explore live templates.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Card variant="glass" hoverEffect className="h-full">
          <CardHeader>
            <CardTitle>Getting started</CardTitle>
            <CardDescription>Install, configure KushProvider, and import your first component.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/docs/installation" className="text-sm text-kush-accent hover:underline">
              Read installation guide →
            </Link>
          </CardContent>
        </Card>
        <Card variant="glass" hoverEffect className="h-full">
          <CardHeader>
            <CardTitle>Components</CardTitle>
            <CardDescription>Primitives, signature effects, motion, and layout systems.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/docs/components" className="text-sm text-kush-accent hover:underline">
              Browse all components →
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
