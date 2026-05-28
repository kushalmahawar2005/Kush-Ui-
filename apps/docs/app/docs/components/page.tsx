import Link from "next/link";
import { Badge, Card, CardTitle, CardDescription } from "@kush-ui/core";
import { componentRegistry } from "../../../lib/component-registry";

const categories = ["primitives", "signature", "motion", "effects", "layout"] as const;

export default function ComponentsIndexPage() {
  const total = componentRegistry.length;

  return (
    <div className="py-12 lg:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div>
          <Link href="/docs" className="text-xs text-kush-muted hover:text-white mb-3 inline-block">
            ← Docs
          </Link>
          <h1 className="text-3xl font-heading font-bold text-white mb-2">Components</h1>
          <p className="text-sm text-kush-muted">Browse documented entries across core and signature systems.</p>
        </div>
        <Badge variant="outline" className="text-[11px]">
          {total} components
        </Badge>
      </div>

      {categories.map((cat) => {
        const items = componentRegistry.filter((c) => c.category === cat);
        if (!items.length) return null;
        return (
          <section key={cat} className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-mono uppercase tracking-widest text-kush-accent">{cat}</h2>
              <span className="text-[10px] text-kush-muted">{items.length} entries</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {items.map((item) => (
                <Link key={item.slug} href={`/docs/${item.slug}`}>
                  <Card variant="glass" hoverEffect className="h-full p-5">
                    <CardTitle className="text-base mb-1">{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                    <Badge variant="outline" className="mt-3 text-[10px]">
                      View docs
                    </Badge>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
