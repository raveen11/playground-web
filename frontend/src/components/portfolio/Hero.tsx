"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconTerminal,
  IconZap,
  IconLayers,
  IconCheck,
  IconArrowUpRight,
} from "./Icons";

type HeroTab = "engineer" | "stack" | "architecture" | "realtime";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<HeroTab>("engineer");
  const [copied, setCopied] = useState(false);

  const codeSnippets: Record<HeroTab, string> = {
    engineer: `const engineer = {
  name: "Raveen Neupane",
  title: "Frontend / Full-Stack Engineer",
  currentRole: "Software Engineer & Frontend Team Lead @ Treeleaf",
  focus: ["Realtime Systems", "Developer Tooling", "AI / RAG"],
  principles: ["Type-Safe Contracts", "Low-Latency UX", "Clean Boundaries"],
  status: "Open to impactful engineering roles & collaborations"
};`,
    stack: `const techStack = {
  frontend: ["React 19", "Next.js 15", "TypeScript", "Tailwind CSS"],
  editors: ["Monaco Editor", "React Flow", "HTML5 Canvas"],
  backend: ["Node.js", "Express 5", "Zod", "JWT + HttpOnly Cookies"],
  realtime: ["WebSockets (ws)", "Multiplayer Sync", "Room Presence"],
  storage: ["PostgreSQL", "Prisma ORM", "Supabase", "pgvector"]
};`,
    architecture: `// Playground Web Monorepo Architecture
// [Client]   Next.js 15 + React 19 (Edge Auth Middleware)
//               │ REST (HttpOnly Cookies) + WS Multiplexing
//               ▼
// [Gateway]  Node.js + Express + WebSocket Hub
//               │ Prisma ORM + pgvector
//               ▼
// [Storage]  PostgreSQL (Supabase) + In-Memory Room State`,
    realtime: `// Single-Pipe WebSocket Room Protocol
socket.send({
  type: "room:join",
  boardId: "workspace-uuid",
  user: { id, name, role: "admin" }
});

// Broadcast optimistic Kanban / Canvas / Chat deltas
socket.on("card:move", applyOptimisticBoardState);
socket.on("presence:update", syncActiveCollaborators);`,
  };

  const tabMeta: { id: HeroTab; label: string }[] = [
    { id: "engineer", label: "engineer.ts" },
    { id: "stack", label: "techStack.ts" },
    { id: "architecture", label: "architecture.ts" },
    { id: "realtime", label: "realtime.ts" },
  ];

  const stats = [
    { value: "4+ Years", label: "Production Engineering", accent: "text-sky-600 dark:text-sky-400" },
    { value: "Team Lead", label: "Frontend @ Treeleaf", accent: "text-indigo-600 dark:text-indigo-400" },
    { value: "5 Live Labs", label: "Interactive Playground", accent: "text-emerald-600 dark:text-emerald-400" },
    { value: "Full-Stack", label: "Realtime + AI / RAG", accent: "text-amber-600 dark:text-amber-400" },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient background grid & color glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute -top-24 left-1/4 w-[560px] h-[420px] bg-sky-500/12 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/6 w-[480px] h-[360px] bg-indigo-500/12 blur-[140px] rounded-full pointer-events-none" />

      <div className="portfolio-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-14 items-center">
          {/* Left Column: Bio & Calls to Action */}
          <div className="lg:col-span-6 space-y-7">
            {/* Availability status badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-mono border border-emerald-600/30 dark:border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              <span>Available for engineering leadership &amp; full-stack roles</span>
            </div>

            {/* Main Headings */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-[var(--foreground)] leading-[1.08]">
                Hi, I&apos;m{" "}
                <span className="gradient-text">Raveen Neupane</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-[var(--accent)] font-mono">
                Frontend / Full-Stack Engineer
              </p>
            </div>

            {/* Core Value Proposition */}
            <div className="space-y-3 max-w-2xl">
              <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
                I design and engineer resilient web applications with{" "}
                <span className="text-[var(--foreground)] font-medium">React, Next.js, TypeScript, and Node.js</span>{" "}
                — combining crisp interfaces with real-time multiplayer systems and AI-powered tooling.
              </p>
              <p className="text-sm text-[var(--muted-dark)] leading-relaxed font-mono">
                Currently exploring distributed WebSocket architectures, collaborative code canvases, and vector RAG pipelines.
              </p>
            </div>

            {/* Generous, Full-Sized Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 font-semibold text-sm transition-all shadow-lg shadow-black/15 whitespace-nowrap"
              >
                <span>Explore My Work</span>
                <IconArrowRight className="w-4 h-4" />
              </a>

              <Link
                href="/playground"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 hover:from-sky-500 hover:to-indigo-500 dark:hover:from-sky-400 dark:hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-sky-600/25 transition-all whitespace-nowrap"
              >
                <IconZap className="w-4 h-4" />
                <span>Launch Playground</span>
              </Link>

              <a
                href="#engineering"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] font-semibold text-sm hover:border-[var(--accent)] hover:bg-[var(--card-hover)] transition-all whitespace-nowrap"
              >
                <IconLayers className="w-4 h-4 text-[var(--accent)]" />
                <span>View Architecture</span>
              </a>
            </div>

            {/* Key Snapshot Stats */}
            <div className="pt-6 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--card)]/70 p-3.5 hover:border-[var(--accent-border)] transition-colors"
                >
                  <div className={`font-mono text-base sm:text-lg font-bold ${stat.accent}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-[var(--muted)] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Code Editor Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--code-border)] bg-[var(--code-bg)] shadow-2xl shadow-sky-950/20 overflow-hidden">
              {/* Window Header */}
              <div className="px-5 py-3.5 border-b border-slate-800 bg-slate-950/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/90" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/90" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/90" />
                  <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                    <IconTerminal className="w-3.5 h-3.5 text-sky-400" />
                    <span>workspace/{activeTab}.ts</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700/80 bg-slate-900 hover:bg-slate-800 text-xs font-mono text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                  title="Copy snippet"
                >
                  {copied ? (
                    <>
                      <IconCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <span>Copy Code</span>
                  )}
                </button>
              </div>

              {/* Tabs */}
              <div className="flex overflow-x-auto border-b border-slate-800 bg-slate-900/60 text-xs font-mono">
                {tabMeta.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2.5 border-r border-slate-800 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? "bg-[var(--code-bg)] text-sky-400 border-b-2 border-b-sky-400 font-semibold"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Code Body */}
              <div className="p-5 sm:p-6 bg-[var(--code-bg)] overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed text-[var(--code-fg)] min-h-[240px]">
                <pre>
                  <code>{codeSnippets[activeTab]}</code>
                </pre>
              </div>

              {/* Bottom Quick Links to Playground Modules */}
              <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="flex items-center gap-2 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Interactive Modules</span>
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href="/playground/kanban"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 transition-colors whitespace-nowrap"
                  >
                    <span>Kanban</span>
                    <IconArrowUpRight className="w-3 h-3" />
                  </Link>
                  <Link
                    href="/playground/whiteboard"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors whitespace-nowrap"
                  >
                    <span>Code Canvas</span>
                    <IconArrowUpRight className="w-3 h-3" />
                  </Link>
                  <Link
                    href="/playground/document"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-500/30 hover:bg-purple-500/25 transition-colors whitespace-nowrap"
                  >
                    <span>RAG Docs</span>
                    <IconArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
