"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, Sparkles } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Textarea,
  useToast
} from "@kush-ui/core";

export default function WaitlistPage() {
  const { toast } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      company: String(form.get("company") || ""),
      role: String(form.get("role") || ""),
      notes: String(form.get("notes") || ""),
      intent: "waitlist"
    };

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = typeof data?.error === "string" ? data.error : "Waitlist submission failed.";
        setError(message);
        toast({ title: "Submission failed", description: message, variant: "destructive" });
        return;
      }

      toast({
        title: "You are on the list",
        description: "We will email you when access opens.",
        variant: "success"
      });
      event.currentTarget.reset();
      setEmail("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      toast({ title: "Submission failed", description: message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden">
      <div className="absolute top-[-15%] left-[50%] -translate-x-1/2 w-[700px] h-[420px] bg-kush-accent/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[5%] right-[-10%] w-[360px] h-[360px] bg-kush-accent/6 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 items-center">
          <div className="space-y-5">
            <Badge variant="accent" className="w-fit">Early access</Badge>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight">
              Join the Kush UI waitlist
            </h1>
            <p className="text-sm sm:text-base text-kush-muted leading-relaxed max-w-xl">
              Get access to premium templates, private component drops, and CLI releases. Tell us what you are building and we will prioritize your invite.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href="/docs">Read docs</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/cli">CLI install</Link>
              </Button>
            </div>
          </div>

          <Card variant="glass" className="p-2">
            <CardHeader className="pb-0">
              <CardTitle className="text-xl">Request access</CardTitle>
              <CardDescription>We usually respond within 24 hours.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <Input label="Name" name="name" placeholder="Your name" required />
                <Input
                  label="Work email"
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  leftIcon={<Mail className="h-4 w-4" />}
                  error={error}
                  required
                />
                <Input label="Company" name="company" placeholder="Company name" />
                <Input label="Role" name="role" placeholder="Design, Engineering, Product" />
                <Textarea
                  label="What are you building?"
                  name="notes"
                  placeholder="Tell us about your product, timeline, and goals."
                  showCount
                  maxLength={220}
                />
                <Button type="submit" variant="glow" className="w-full" disabled={loading}>
                  {loading ? "Submitting..." : "Join waitlist"}
                </Button>
              </form>
              <p className="text-xs text-kush-muted mt-4">
                Already have access? <Link href="/auth" className="text-kush-accent hover:underline">Sign in</Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
