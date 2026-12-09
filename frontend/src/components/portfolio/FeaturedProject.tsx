"use client";

import Link from "next/link";
import {
  IconZap,
  IconLayers,
  IconGithub,
  IconArrowUpRight,
  IconUsers,
  IconCode,
  IconSparkles,
} from "./Icons";

export default function FeaturedProject() {
  const modules = [
    {
      title: "Multiplayer Kanban",
      badge: "Realtime Sync",
      desc: "Live board with optimistic drag & drop, column sorting, task status updates, and multiplayer presence sync over WebSockets.",
      route: "/playground/kanban",
      icon: <IconLayers className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      tag: "Live Room Sync",
    },
    {
      title: "Collaborative Code Canvas",
      badge: "React Flow + Monaco",
      desc: "Infinite whiteboard canvas with embedded Monaco code editors, multi-language support, real-time sync, and folder AST import.",
      route: "/playground/whiteboard",
      icon: <IconCode className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      tag: "Infinite Canvas",
    },
    {
      title: "Document RAG Intelligence",
      badge: "Vector AI Search",
      desc: "Upload technical documentation and markdown files, vectorize content, and perform conversational AI retrieval queries.",
      route: "/playground/document",
      icon: <IconSparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      tag: "AI Context",
    },
    {
      title: "Multi-User Presence & Paper Doc",
      badge: "Low-Latency WS",
      desc: "Real-time user presence tracking, active room participants, typing indicator broadcasts, and shared paper doc notes.",
      route: "/playground/paper",
      icon: <IconUsers className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      tag: "Multiplayer Engine",
    },
  ];

  const techStack = [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Node.js",
    "WebSockets",
    "PostgreSQL",
    "Prisma ORM",
    "Supabase",
    "Monaco Editor",
    "React Flow",
    "Zod",
    "Tailwind CSS",
  ];

  return (
    <section id="featured-project" className="py-20 border-t border-[var(--border)] relative">
      <div className="portfolio-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
              <span>03.</span>
              <span>Flagship Workspace</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
              Featured Project: Playground Web
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              A collaborative developer workspace and personal engineering laboratory exploring
              realtime collaboration, code editing, project management, AI/RAG, and modern full-stack architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/playground"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 hover:from-sky-500 hover:to-indigo-500 dark:hover:from-sky-400 dark:hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-sky-600/20 transition-all whitespace-nowrap"
            >
              <IconZap className="w-4 h-4" />
              <span>Launch Playground</span>
            </Link>
            <a
              href="https://github.com/raveen11/playground-web"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--accent)] hover:bg-[var(--card-hover)] font-semibold text-sm transition-all whitespace-nowrap"
            >
              <IconGithub className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          </div>
        </div>

        {/* Main Featured Container */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-2xl shadow-black/15">
          {/* Header Bar */}
          <div className="px-6 py-4 border-b border-slate-800 bg-[var(--code-bg)] text-[var(--code-fg)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs sm:text-sm font-semibold text-white">
                playground-web / architecture-sandbox
              </span>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                v0.1.0 • Monorepo
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span>Status:</span>
              <span className="text-emerald-400 font-semibold">Protected &amp; Live</span>
            </div>
          </div>

          {/* Interactive Feature Cards Grid */}
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {modules.map((mod) => (
              <div
                key={mod.title}
                className="group relative p-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-all flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-[var(--card)] border border-[var(--border)]">
                        {mod.icon}
                      </div>
                      <h3 className="text-base font-bold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                        {mod.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] whitespace-nowrap">
                      {mod.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                    {mod.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[var(--muted-dark)]">{mod.tag}</span>
                  <Link
                    href={mod.route}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-sky-600/10 dark:bg-sky-500/15 border border-sky-600/30 dark:border-sky-500/30 text-xs font-mono font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-600 hover:text-white dark:hover:bg-sky-500 dark:hover:text-white transition-all whitespace-nowrap"
                  >
                    <span>Open Module</span>
                    <IconArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Architecture Highlights & Tech Stack Strip */}
          <div className="px-6 sm:px-8 py-6 border-t border-[var(--border)] bg-[var(--surface)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--muted-dark)]">
                Core Technologies &amp; Protocol
              </span>
              <a
                href="#engineering"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--accent)] hover:underline"
              >
                <span>Read Full Technical Architecture Spec</span>
                <span>→</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
