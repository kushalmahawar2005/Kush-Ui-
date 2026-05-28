import type { ReactNode } from "react";
import Link from "next/link";
import { Button, Navbar, NavbarBrand, NavbarContent, NavbarLink } from "@kush-ui/core";
import { MobileNav } from "../../components/MobileNav";
import { DocsSidebar } from "../../components/DocsSidebar";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden">
      <div className="absolute top-[-15%] left-[50%] -translate-x-1/2 w-[700px] h-[450px] bg-kush-accent/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[300px] bg-kush-accent/5 blur-[120px] rounded-full pointer-events-none" />
      <Navbar>
        <NavbarBrand>
          <Link href="/" className="flex items-center gap-1.5">
            <span className="font-heading font-extrabold tracking-wide">KUSH</span>
            <span className="text-kush-accent">DOCS</span>
          </Link>
        </NavbarBrand>
        <NavbarContent>
          <NavbarLink asChild>
            <Link href="/">Home</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/showcase">Showcase</Link>
          </NavbarLink>
          <NavbarLink active asChild>
            <Link href="/docs">Docs</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/docs/components">Components</Link>
          </NavbarLink>
          <NavbarLink asChild>
            <Link href="/templates">Templates</Link>
          </NavbarLink>
        </NavbarContent>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <Link href="/docs/installation">Installation</Link>
          </Button>
          <MobileNav
            title="Docs menu"
            description="Jump to key sections"
            links={[
              { label: "Docs Home", href: "/docs" },
              { label: "Installation", href: "/docs/installation" },
              { label: "Components", href: "/docs/components" },
              { label: "Templates", href: "/templates" },
              { label: "Showcase", href: "/showcase" },
              { label: "Home", href: "/" }
            ]}
            actions={[{ label: "Start Installation", href: "/docs/installation", variant: "glow" }]}
          />
        </div>
      </Navbar>
      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-24 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
          <DocsSidebar />
          <div className="min-w-0">{children}</div>
        </div>
      </main>
    </div>
  );
}
