"use client";

import * as React from "react";
import { ArrowLeft, Terminal, Clipboard, Check } from "lucide-react";
import { Button, Card, Navbar, NavbarBrand, NavbarContent, NavbarLink, Badge, useToast } from "@kush-ui/core";
import Link from "next/link";
import { MobileNav } from "../../../components/MobileNav";

export default function DevToolTemplate() {
  const { toast } = useToast();
  const [copied, setCopied] = React.useState(false);
  const [activeLang, setActiveLang] = React.useState("js");

  const handleGetKeys = () => {
    toast({
      title: "API key request started",
      description: "This template can connect the CTA to your auth flow.",
      variant: "accent"
    });
  };

  const codeSnippets = {
    js: `import { createClient } from "@kush-db/client";

const db = createClient({
  url: "kush://db.edge.kush-ui.dev",
  token: process.env.KUSH_DB_TOKEN
});

// Stream real-time analytical logs
const query = await db.collections("analytics")
  .find({ status: 200 })
  .limit(5)
  .subscribe();`,
    python: `from kush_db import create_client
import os

db = create_client(
    url="kush://db.edge.kush-ui.dev",
    token=os.environ.get("KUSH_DB_TOKEN")
)

# Stream real-time analytical logs
query = db.collections("analytics") \\
    .find({"status": 200}) \\
    .limit(5) \\
    .subscribe()`,
    rust: `use kush_db::create_client;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let db = create_client()
        .url("kush://db.edge.kush-ui.dev")
        .token(std::env::var("KUSH_DB_TOKEN")?)
        .connect()
        .await?;

    let logs = db.collection("analytics")
        .find(doc! { "status": 200 })
        .limit(5)
        .subscribe()
        .await?;
}`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText("npm i -g @kush-db/cli");
    setCopied(true);
    toast({
      title: "CLI command copied",
      description: "Install command is ready in your clipboard.",
      variant: "success"
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden pb-20 font-sans">
      {/* Dev-tool specific visual background */}
      <div className="absolute top-[10%] left-[50%] -translate-x-1/2 w-[700px] h-[350px] bg-kush-accent/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <Navbar>
        <NavbarBrand>
          <Link href="/templates" className="flex items-center gap-1.5 font-heading font-extrabold tracking-wide text-white">
            <span>KUSH</span>
            <span className="text-kush-accent">DEV</span>
          </Link>
        </NavbarBrand>
        <NavbarContent>
          <NavbarLink href="#features">Console</NavbarLink>
          <NavbarLink href="#sdk">SDK Preview</NavbarLink>
          <NavbarLink href="#cli">CLI Reference</NavbarLink>
        </NavbarContent>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/templates" className="hidden sm:flex items-center gap-1.5 text-xs text-kush-muted hover:text-white mr-3">
            <ArrowLeft className="h-4 w-4" /> Back to Templates
          </Link>
          <Button
            variant="glow"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={handleGetKeys}
          >
            Get API Keys
          </Button>
          <MobileNav
            title="Dev Tool"
            description="Navigate this template"
            links={[
              { label: "Back to Templates", href: "/templates" },
              { label: "Console", href: "#features" },
              { label: "SDK Preview", href: "#sdk" },
              { label: "CLI Reference", href: "#cli" }
            ]}
            actions={[{ label: "Get API Keys", onClick: handleGetKeys, variant: "glow" }]}
          />
        </div>
      </Navbar>

      {/* Terminal Tech Hero */}
      <section id="features" className="max-w-5xl mx-auto px-6 pt-24 pb-20 relative z-10 text-center scroll-mt-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.06] bg-white/5 text-xs text-neutral-300 mb-8 font-mono select-none">
          <Terminal className="h-4 w-4 text-kush-accent" />
          <span>npm install -g @kush-db/cli</span>
        </div>

        <h1 className="text-4xl sm:text-7xl font-bold font-heading tracking-tight leading-[1.05] mb-6">
          Real-time edge data <br />
          <span className="bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent">
            streaming for developers.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-kush-muted leading-relaxed mb-10">
          Kush DB is a zero-latency global stream-cache database. Plug your collection endpoints 
          directly into Edge functions and query via lightweight client SDKs.
        </p>

        {/* Copy-paste Command line input box */}
        <div className="max-w-md mx-auto bg-kush-surface border border-kush-border rounded-lg p-2.5 flex items-center justify-between gap-3 mb-20 font-mono text-sm">
          <div className="flex items-center gap-2 text-neutral-400">
            <span className="text-kush-accent font-bold">$</span>
            <span>npm i -g @kush-db/cli</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleCopy} className="h-8 w-8 p-0 shrink-0">
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Clipboard className="h-3.5 w-3.5 text-kush-muted" />}
          </Button>
        </div>

        {/* Interactive Code Preview Block */}
        <div id="sdk" className="max-w-3xl mx-auto scroll-mt-24">
          <Card variant="glass" className="p-1 border-white/[0.08] shadow-[0_24px_50px_rgba(0,0,0,0.8)]">
            <div className="bg-black/90 rounded-lg p-2 text-left flex flex-col h-[320px] overflow-hidden font-mono border border-white/[0.04]">
              {/* Tabs for Language switching */}
              <div className="flex items-center justify-between border-b border-white/[0.06] p-2 bg-neutral-950/50 rounded-t-md">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                  <span className="text-[10px] text-kush-muted ml-3 uppercase font-bold tracking-wider">SDK Query Preview</span>
                </div>
                <div className="flex bg-white/5 border border-white/[0.04] p-0.5 rounded text-[10px] select-none">
                  <button
                    onClick={() => setActiveLang("js")}
                    className={`px-3 py-1 rounded-sm cursor-pointer transition-all ${activeLang === "js" ? "bg-white/10 text-white font-bold" : "text-kush-muted hover:text-neutral-300"}`}
                  >
                    Node.js
                  </button>
                  <button
                    onClick={() => setActiveLang("python")}
                    className={`px-3 py-1 rounded-sm cursor-pointer transition-all ${activeLang === "python" ? "bg-white/10 text-white font-bold" : "text-kush-muted hover:text-neutral-300"}`}
                  >
                    Python
                  </button>
                  <button
                    onClick={() => setActiveLang("rust")}
                    className={`px-3 py-1 rounded-sm cursor-pointer transition-all ${activeLang === "rust" ? "bg-white/10 text-white font-bold" : "text-kush-muted hover:text-neutral-300"}`}
                  >
                    Rust
                  </button>
                </div>
              </div>

              {/* Display code output */}
              <div className="p-4 flex-1 overflow-y-auto text-xs text-neutral-300 leading-relaxed bg-black/60">
                <pre>
                  <code>{codeSnippets[activeLang as keyof typeof codeSnippets]}</code>
                </pre>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Terminal CLI interactive reference block */}
      <section id="cli" className="max-w-4xl mx-auto px-6 py-20 relative z-10 border-t border-white/[0.04] scroll-mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <Badge variant="accent">CLI Reference</Badge>
            <h2 className="text-3xl font-extrabold font-heading text-white mt-3 mb-6">Manage streams from your shell</h2>
            <p className="text-sm text-kush-muted leading-relaxed mb-6">
              Create topics, monitor latencies, and sync datasets instantly using a powerful CLI kit that behaves exactly like standard developer control interfaces.
            </p>
            <ul className="space-y-4 text-xs font-mono text-neutral-300">
              <li className="flex items-start gap-2">
                <span className="text-kush-accent font-bold">$</span>
                <div>
                  <span className="text-white font-bold">kush init</span>
                  <span className="text-kush-muted block">Initialize a local project container configuration.</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-kush-accent font-bold">$</span>
                <div>
                  <span className="text-white font-bold">kush topics create logs-channel</span>
                  <span className="text-kush-muted block">Create an edge broadcast logging stream channel.</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-kush-accent font-bold">$</span>
                <div>
                  <span className="text-white font-bold">kush dev</span>
                  <span className="text-kush-muted block">Start local telemetry and mock API client query listeners.</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-kush-surface border border-kush-border rounded-lg p-5 font-mono text-xs text-neutral-400 h-[280px] overflow-hidden shadow-2xl relative">
            <div className="absolute top-2 right-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[9px] text-kush-muted uppercase font-bold font-sans">Active Shell Listener</span>
            </div>
            <p className="text-neutral-500">// Terminal output simulation</p>
            <p className="text-white mt-2">$ kush dev</p>
            <p className="text-neutral-500">▲ Dev server starting on port 8080 ...</p>
            <p className="text-neutral-500">Connecting telemetry client to global Edge cluster ...</p>
            <p className="text-emerald-400">✓ Server Handshake Successful! POP: BLR-1</p>
            <p className="text-white mt-4">[19:42:10] Received broadcast on topic &quot;logs-channel&quot;</p>
            <p className="text-kush-accent font-semibold">Data: &#123; user_id: &quot;usr_42a&quot;, bytes: 1420, pop: &quot;SGP&quot; &#125;</p>
            <p className="text-white">[19:42:12] Received broadcast on topic &quot;logs-channel&quot;</p>
            <p className="text-kush-accent font-semibold">Data: &#123; user_id: &quot;usr_89f&quot;, bytes: 902, pop: &quot;FRA&quot; &#125;</p>
          </div>
        </div>
      </section>
    </div>
  );
}
