"use client";

import * as React from "react";
import Link from "next/link";
import { Clipboard, Check, Terminal } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  useToast
} from "@kush-ui/core";

const commands = {
  npm: "npm i -g @kush-db/cli",
  pnpm: "pnpm add -g @kush-db/cli",
  bun: "bun add -g @kush-db/cli"
};

export default function CliPage() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = React.useState<"npm" | "pnpm" | "bun">("pnpm");
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(commands[activeTab]);
      setCopied(true);
      toast({
        title: "Command copied",
        description: "Paste it into your terminal to install the CLI.",
        variant: "success"
      });
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Select the command and copy it manually.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden">
      <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[720px] h-[420px] bg-kush-accent/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[8%] right-[-10%] w-[360px] h-[360px] bg-kush-accent/6 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-6">
          <Badge variant="accent" className="w-fit">CLI toolkit</Badge>
          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight">
            Install the Kush CLI
          </h1>
          <p className="text-sm sm:text-base text-kush-muted leading-relaxed">
            Use the CLI to scaffold components, sync tokens, and deploy templates with a single command.
          </p>
        </div>

        <Card variant="glass" className="mt-10 p-2">
          <CardHeader>
            <CardTitle>Quick install</CardTitle>
            <CardDescription>Select your package manager and copy the command.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs
              defaultValue="pnpm"
              value={activeTab}
              onValueChange={(value) => setActiveTab(value as "npm" | "pnpm" | "bun")}
              variant="pill"
            >
              <TabsList>
                <TabsTrigger value="pnpm">pnpm</TabsTrigger>
                <TabsTrigger value="npm">npm</TabsTrigger>
                <TabsTrigger value="bun">bun</TabsTrigger>
              </TabsList>

              {Object.entries(commands).map(([key, cmd]) => (
                <TabsContent key={key} value={key} className="mt-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-black/40 p-4 font-mono text-xs text-neutral-300">
                    <div className="flex items-center gap-2">
                      <Terminal className="h-4 w-4 text-kush-accent" />
                      <span>{cmd}</span>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleCopy} className="shrink-0">
                      {copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </Button>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card variant="glass" className="p-6">
            <CardTitle className="text-lg">Next steps</CardTitle>
            <CardDescription className="mt-2">
              Generate new components, sync tokens, and deploy templates with the CLI.
            </CardDescription>
            <div className="mt-4 space-y-2 text-xs font-mono text-neutral-300">
              <p>$ kush init</p>
              <p>$ kush add spotlight-card</p>
              <p>$ kush deploy --prod</p>
            </div>
          </Card>
          <Card variant="glass" className="p-6">
            <CardTitle className="text-lg">Need API keys?</CardTitle>
            <CardDescription className="mt-2">Sign in to generate your CLI tokens.</CardDescription>
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <Button asChild variant="glow" className="w-full sm:w-auto">
                <Link href="/auth?intent=api-keys">Access keys</Link>
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="/docs">Read docs</Link>
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
