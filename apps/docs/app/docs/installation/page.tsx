import Link from "next/link";
import { Badge } from "@kush-ui/core";

export default function InstallationPage() {
  return (
    <div className="py-12 lg:py-16">
      <Link href="/docs" className="text-xs text-kush-muted hover:text-white mb-6 inline-block">
        ← Docs
      </Link>
      <div className="max-w-3xl">
        <Badge variant="outline" className="mb-4">Setup</Badge>
        <h1 className="text-3xl font-heading font-bold text-white mb-6">Installation</h1>

        <section className="space-y-6 text-sm text-neutral-300">
          <div>
            <h2 className="text-white font-semibold mb-2">1. Install dependencies</h2>
            <pre className="rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-xs overflow-x-auto">
{`pnpm add @kush-ui/core framer-motion
# peer: react react-dom`}
            </pre>
          </div>
          <div>
            <h2 className="text-white font-semibold mb-2">2. Wrap with KushProvider</h2>
            <pre className="rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-xs overflow-x-auto">
{`import { KushProvider } from '@kush-ui/core';

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>
        <KushProvider smoothScroll grain magneticCursor={false}>
          {children}
        </KushProvider>
      </body>
    </html>
  );
}`}
            </pre>
          </div>
          <div>
            <h2 className="text-white font-semibold mb-2">3. Tailwind v4</h2>
            <p className="text-kush-muted mb-2">
              Scan Kush UI sources in your globals.css:
            </p>
            <pre className="rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-xs overflow-x-auto">
{`@import "tailwindcss";
@source "../node_modules/@kush-ui/core/src/**/*.tsx";`}
            </pre>
          </div>
          <div>
            <h2 className="text-white font-semibold mb-2">4. CLI (coming soon)</h2>
            <pre className="rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-xs text-kush-muted">
{`npx kush-ui add button
npx kush-ui add spotlight-card`}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
