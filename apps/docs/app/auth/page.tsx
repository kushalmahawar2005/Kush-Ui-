"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Mail, User } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  useToast
} from "@kush-ui/core";

export default function AuthPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const intent = searchParams.get("intent");

  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  const [signInEmail, setSignInEmail] = React.useState("");
  const [signInPassword, setSignInPassword] = React.useState("");

  const [signUpName, setSignUpName] = React.useState("");
  const [signUpEmail, setSignUpEmail] = React.useState("");
  const [signUpCompany, setSignUpCompany] = React.useState("");
  const [signUpPassword, setSignUpPassword] = React.useState("");

  const intentLabel = intent === "api-keys"
    ? "Access API keys"
    : intent === "deploy"
      ? "Deploy your app"
      : "Access Kush UI";

  const submitAuth = async (payload: Record<string, string>, mode: "sign-in" | "sign-up") => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, intent: intent ?? mode })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = typeof data?.error === "string" ? data.error : "Authentication failed.";
        setError(message);
        toast({ title: "Auth failed", description: message, variant: "destructive" });
        return;
      }

      toast({
        title: mode === "sign-in" ? "Signed in" : "Account created",
        description: "Redirecting to your workspace...",
        variant: "success"
      });
      router.push("/showcase");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      toast({ title: "Auth failed", description: message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-kush-bg text-white overflow-x-hidden">
      <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[700px] h-[420px] bg-kush-accent/12 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[5%] right-[-10%] w-[360px] h-[360px] bg-kush-accent/6 blur-[120px] rounded-full pointer-events-none" />

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 items-center">
          <div className="space-y-5">
            <Badge variant="accent">Secure access</Badge>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold tracking-tight">
              {intentLabel}
            </h1>
            <p className="text-sm sm:text-base text-kush-muted leading-relaxed max-w-xl">
              Sign in to unlock templates, CLI tooling, and private component drops. New here? Create an account in less than a minute.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href="/docs/installation">Installation guide</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/waitlist">Request access</Link>
              </Button>
            </div>
          </div>

          <Card variant="glass" className="p-2">
            <CardHeader className="pb-0">
              <CardTitle className="text-xl">Account access</CardTitle>
              <CardDescription>Use your email and password to continue.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="sign-in" variant="pill" className="mt-4">
                <TabsList className="w-full justify-between">
                  <TabsTrigger value="sign-in" className="flex-1">Sign in</TabsTrigger>
                  <TabsTrigger value="sign-up" className="flex-1">Create account</TabsTrigger>
                </TabsList>

                <TabsContent value="sign-in">
                  <form
                    className="space-y-4"
                    onSubmit={(event) => {
                      event.preventDefault();
                      submitAuth({ email: signInEmail, password: signInPassword }, "sign-in");
                    }}
                  >
                    <Input
                      label="Email"
                      type="email"
                      placeholder="name@company.com"
                      value={signInEmail}
                      onChange={(event) => setSignInEmail(event.target.value)}
                      leftIcon={<Mail className="h-4 w-4" />}
                      error={error}
                      required
                    />
                    <Input
                      label="Password"
                      type="password"
                      placeholder="Enter your password"
                      value={signInPassword}
                      onChange={(event) => setSignInPassword(event.target.value)}
                      leftIcon={<Lock className="h-4 w-4" />}
                      required
                    />
                    <Button type="submit" variant="glow" className="w-full" disabled={loading}>
                      {loading ? "Signing in..." : "Sign in"}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="sign-up">
                  <form
                    className="space-y-4"
                    onSubmit={(event) => {
                      event.preventDefault();
                      submitAuth({
                        name: signUpName,
                        email: signUpEmail,
                        company: signUpCompany,
                        password: signUpPassword
                      }, "sign-up");
                    }}
                  >
                    <Input
                      label="Full name"
                      placeholder="Kushal Mahawar"
                      value={signUpName}
                      onChange={(event) => setSignUpName(event.target.value)}
                      leftIcon={<User className="h-4 w-4" />}
                      required
                    />
                    <Input
                      label="Work email"
                      type="email"
                      placeholder="name@company.com"
                      value={signUpEmail}
                      onChange={(event) => setSignUpEmail(event.target.value)}
                      leftIcon={<Mail className="h-4 w-4" />}
                      required
                    />
                    <Input
                      label="Company"
                      placeholder="Your company"
                      value={signUpCompany}
                      onChange={(event) => setSignUpCompany(event.target.value)}
                    />
                    <Input
                      label="Password"
                      type="password"
                      placeholder="Create a password"
                      value={signUpPassword}
                      onChange={(event) => setSignUpPassword(event.target.value)}
                      leftIcon={<Lock className="h-4 w-4" />}
                      required
                    />
                    <Button type="submit" variant="glow" className="w-full" disabled={loading}>
                      {loading ? "Creating account..." : "Create account"}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
