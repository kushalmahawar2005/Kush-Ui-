"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, Layout, TrendingUp, Users, Cpu, DollarSign, Activity, Settings, Database, Key, Shield, User, Bell, LogOut, ChevronDown, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Avatar, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, useToast, Tabs, TabsList, TabsTrigger, TabsContent } from "@kush-ui/core";
import Link from "next/link";
import { MobileNav } from "../../../components/MobileNav";

export default function DashboardTemplate() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = React.useState("analytics");
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const stats = [
    {
      title: "Total Revenue",
      value: "$48,259.80",
      change: "+12.4% vs last month",
      icon: <DollarSign className="h-4 w-4 text-emerald-400" />,
      color: "from-emerald-950/20 to-transparent border-emerald-900/30"
    },
    {
      title: "Active Users",
      value: "14,295",
      change: "+8.2% vs last month",
      icon: <Users className="h-4 w-4 text-kush-accent" />,
      color: "from-kush-accent/10 to-transparent border-kush-accent/20"
    },
    {
      title: "Edge CPU Load",
      value: "42.8%",
      change: "Stable (Avg 32ms RTT)",
      icon: <Cpu className="h-4 w-4 text-amber-400" />,
      color: "from-amber-950/20 to-transparent border-amber-900/30"
    },
    {
      title: "API Status",
      value: "99.98%",
      change: "Uptime (last 30 days)",
      icon: <Activity className="h-4 w-4 text-blue-400" />,
      color: "from-blue-950/20 to-transparent border-blue-900/30"
    }
  ];

  const apiLogs = [
    { id: "req_f81d4", endpoint: "POST /v1/chat/completions", status: 200, time: "42ms", date: "Just now" },
    { id: "req_a7c29", endpoint: "GET /v1/users/me", status: 200, time: "12ms", date: "2 mins ago" },
    { id: "req_b8d34", endpoint: "POST /v1/deployments", status: 201, time: "248ms", date: "5 mins ago" },
    { id: "req_c7a10", endpoint: "DELETE /v1/domains/kush-ui.dev", status: 404, time: "8ms", date: "12 mins ago" },
    { id: "req_e12d4", endpoint: "POST /v1/waitlist/subscribe", status: 200, time: "32ms", date: "24 mins ago" }
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast({
        title: "Stats Refreshed",
        description: "Dashboard analytics synced with core server registers.",
        variant: "success"
      });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-kush-bg text-white flex flex-col font-sans">
      {/* Top dashboard header bar */}
      <header className="h-16 border-b border-kush-border bg-kush-surface/40 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-6">
          <Link href="/templates" className="hidden sm:flex items-center gap-1 text-xs text-kush-muted hover:text-white mr-2">
            <ArrowLeft className="h-4 w-4" /> Templates
          </Link>
          <div className="flex items-center gap-1.5 font-heading font-extrabold tracking-wide text-white">
            <span>KUSH</span>
            <span className="text-kush-accent">DASH</span>
          </div>
          <span className="h-4 w-px bg-kush-border hidden sm:block" />
          <Badge variant="success" className="hidden sm:inline-flex">Core Console v2</Badge>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing} className="hidden sm:inline-flex h-9 px-3 gap-1.5">
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span className="hidden md:inline">Sync DB</span>
          </Button>
          <MobileNav
            title="Dashboard"
            description="Jump to key sections"
            links={[
              { label: "Back to Templates", href: "/templates" },
              { label: "Overview", href: "#overview" },
              { label: "Stats", href: "#stats" },
              { label: "Infrastructure", href: "#infrastructure" }
            ]}
            actions={[{ label: "Sync DB", onClick: handleRefresh, variant: "outline" }]}
          />

          {/* Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 hover:bg-white/5 p-1 rounded-full outline-none focus:outline-none cursor-pointer">
                <Avatar fallback="Kushal Mahawar" size="sm" />
                <ChevronDown className="h-3.5 w-3.5 text-kush-muted" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuLabel>Console Profile</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" /> Personal Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Database className="mr-2 h-4 w-4" /> Workspaces
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" /> Admin Console
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-400 focus:bg-red-950/40">
                <LogOut className="mr-2 h-4 w-4" /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main layout container with sidebar */}
      <div className="flex flex-1">
        {/* Side Panel Navigation */}
        <aside className="w-64 border-r border-kush-border bg-kush-surface/20 hidden lg:flex flex-col p-4 justify-between h-[calc(100vh-4rem)] sticky top-16">
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-kush-muted px-3 uppercase tracking-wider">Main Console</span>
              <nav className="space-y-0.5">
                <a href="#overview" className="flex items-center gap-3 px-3 py-2 text-sm rounded-md bg-white/5 border border-white/[0.04] text-white font-medium select-none">
                  <Layout className="h-4 w-4 text-kush-accent" /> Overview
                </a>
                <a href="#stats" className="flex items-center gap-3 px-3 py-2 text-sm rounded-md text-kush-muted hover:text-neutral-200 select-none">
                  <TrendingUp className="h-4 w-4" /> Analytics
                </a>
                <a href="#infrastructure" className="flex items-center gap-3 px-3 py-2 text-sm rounded-md text-kush-muted hover:text-neutral-200 select-none">
                  <RefreshCw className="h-4 w-4" /> Sync Logs
                </a>
              </nav>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-kush-muted px-3 uppercase tracking-wider">Infrastructure</span>
              <nav className="space-y-0.5">
                <a href="#infrastructure" className="flex items-center gap-3 px-3 py-2 text-sm rounded-md text-kush-muted hover:text-neutral-200 select-none">
                  <Database className="mr-2 h-4 w-4" /> Databases
                </a>
                <a href="#infrastructure" className="flex items-center gap-3 px-3 py-2 text-sm rounded-md text-kush-muted hover:text-neutral-200 select-none">
                  <Key className="mr-2 h-4 w-4" /> API Keys
                </a>
                <a href="#infrastructure" className="flex items-center gap-3 px-3 py-2 text-sm rounded-md text-kush-muted hover:text-neutral-200 select-none">
                  <Shield className="mr-2 h-4 w-4" /> Security Settings
                </a>
              </nav>
            </div>
          </div>

          <div className="p-3 bg-white/5 border border-white/[0.04] rounded-lg">
            <span className="text-[10px] text-kush-muted block font-semibold uppercase">Workspace Billing</span>
            <div className="flex justify-between items-center mt-2 text-xs font-bold text-white">
              <span>Pro Plan</span>
              <span className="text-kush-accent">$49/mo</span>
            </div>
            <div className="w-full bg-black/50 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-kush-accent h-full w-[65%]" />
            </div>
            <span className="text-[9px] text-kush-muted block mt-2">650GB of 1TB edge bandwidth used.</span>
          </div>
        </aside>

        {/* Dashboard Main Content Area */}
        <main className="flex-1 p-6 space-y-8 overflow-y-auto">
          <section id="overview" className="scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold font-heading text-white">Overview Console</h1>
                <p className="text-xs text-kush-muted">Real-time usage analytics and Edge operations status.</p>
              </div>
              <div className="flex gap-2">
                <Badge variant="accent" className="h-6">AWS Frankfurt region</Badge>
                <Badge variant="outline" className="h-6">Healthy</Badge>
              </div>
            </div>
          </section>

          {/* Stats Cards Row */}
          <section id="stats" className="scroll-mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <Card key={i} className={`bg-gradient-to-b border ${stat.color}`}>
                  <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
                    <span className="text-xs font-semibold uppercase tracking-wider text-kush-muted">{stat.title}</span>
                    <div className="p-1.5 bg-white/5 border border-white/[0.04] rounded">
                      {stat.icon}
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <div className="text-2xl font-bold text-white font-heading">{stat.value}</div>
                    <p className="text-[10px] text-neutral-400 mt-1">{stat.change}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Interactive SVG Sparkline Graphs & Tables Grid */}
          <section id="infrastructure" className="scroll-mt-24">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* SVG Interactive graph */}
            <Card variant="glass" className="xl:col-span-2 p-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Edge API Latency (ms)</CardTitle>
                    <CardDescription>Average routing response times dynamically aggregated.</CardDescription>
                  </div>
                  <Badge variant="accent">Live telemetry</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4 h-[240px] flex items-end">
                {/* SVG Graph rendering path */}
                <div className="w-full h-full relative">
                  <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7c6aff" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#7c6aff" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Shadow mesh */}
                    <path
                      d="M0 160 Q 50 140 100 150 T 200 90 T 300 110 T 400 40 T 500 50 L 500 200 L 0 200 Z"
                      fill="url(#chart-glow)"
                    />
                    {/* Line path */}
                    <motion.path
                      d="M0 160 Q 50 140 100 150 T 200 90 T 300 110 T 400 40 T 500 50"
                      fill="none"
                      stroke="#7c6aff"
                      strokeWidth="2.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                    />
                    {/* Circle indicators */}
                    <circle cx="200" cy="90" r="4.5" fill="#7c6aff" stroke="#080808" strokeWidth="1.5" />
                    <circle cx="300" cy="110" r="4.5" fill="#7c6aff" stroke="#080808" strokeWidth="1.5" />
                    <circle cx="400" cy="40" r="4.5" fill="#ffffff" stroke="#7c6aff" strokeWidth="2" className="animate-pulse" />
                  </svg>
                  {/* Floating tooltip mockup */}
                  <div className="absolute top-4 right-[20%] bg-kush-surface border border-kush-border text-[9px] font-mono px-2 py-1 rounded text-white shadow-lg">
                    Peak: 40ms at 19:40
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Side API log drawer */}
            <Card variant="glass" className="p-2">
              <CardHeader>
                <CardTitle>Recent Requests</CardTitle>
                <CardDescription>Live HTTP request logs streaming.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {apiLogs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between text-xs border-b border-white/[0.03] pb-2 last:border-0 last:pb-0">
                      <div className="space-y-1">
                        <span className="font-mono text-white font-medium block">{log.endpoint}</span>
                        <span className="text-[10px] text-kush-muted block">{log.id} // {log.date}</span>
                      </div>
                      <div className="text-right space-y-1">
                        <span className={`inline-flex px-1.5 py-0.5 rounded-sm font-semibold font-mono text-[9px] ${log.status >= 400 ? "bg-red-950/50 text-red-400" : "bg-emerald-950/50 text-emerald-400"}`}>
                          {log.status}
                        </span>
                        <span className="block font-mono text-[10px] text-kush-muted">{log.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
