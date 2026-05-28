import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@kush-ui/core";
import { componentRegistry, getComponentBySlug } from "../../../lib/component-registry";
import { ComponentPreview } from "./preview";

export function generateStaticParams() {
  return componentRegistry.map((c) => ({ component: c.slug }));
}

export default async function ComponentDocPage({
  params
}: {
  params: Promise<{ component: string }>;
}) {
  const { component: slug } = await params;
  const entry = getComponentBySlug(slug);
  if (!entry) notFound();

  return (
    <div className="py-12 lg:py-16">
      <Link href="/docs/components" className="text-xs text-kush-muted hover:text-white mb-6 inline-block">
        ← Components
      </Link>
      <div className="mb-8">
        <Badge variant="accent" className="mb-3 capitalize">
          {entry.category}
        </Badge>
        <h1 className="text-4xl font-heading font-bold text-white mb-2">{entry.name}</h1>
        <p className="text-kush-muted">{entry.description}</p>
      </div>

      <section className="mb-10">
        <h2 className="text-sm font-semibold text-white mb-3">Preview</h2>
        <div className="rounded-xl border border-white/10 bg-kush-surface/50 p-6 sm:p-8 min-h-[120px] flex items-center justify-center">
          <ComponentPreview slug={slug} />
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-sm font-semibold text-white mb-3">Usage</h2>
        <pre className="rounded-lg border border-white/10 bg-black/50 p-4 font-mono text-xs text-neutral-300 overflow-x-auto">
          {`${entry.importLine};\n\n<${entry.name} />`}
        </pre>
      </section>
    </div>
  );
}
