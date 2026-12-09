"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconShield,
  IconNetwork,
  IconSparkles,
  IconCode,
  IconCheck,
  IconArrowUpRight,
} from "./Icons";

export default function SystemHighlights() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const pillars = [
    {
      id: "auth",
      title: "Multi-Tenant Auth & RBAC",
      subtitle: "Security & Tenant Isolation",
      icon: <IconShield className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      badge: "Edge + Express Guards",
      summary:
        "End-to-end session security combining Next.js Edge Middleware, AuthGuard role gates, HttpOnly JWT access/refresh cookies, and Express route-level authorization.",
      guarantees: [
        "All workspace routes (/playground, /whiteboard, /document, /game) gated at Edge + Client",
        "Role-scoped administrative routes (/admin/companies for super_admin, /company/users for admins)",
        "Every backend REST resource (/boards, /tickets, /documents, /chat) protected with requireAuth",
        "Automatic refresh token rotation and company-scoped Prisma queries",
      ],
      ctaLabel: "Manage Team Access",
      ctaHref: "/playground/team",
    },
    {
      id: "realtime",
      title: "WebSocket Room Multiplexing",
      subtitle: "Low-Latency Collaboration",
      icon: <IconNetwork className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      badge: "Single-Pipe Sync",
      summary:
        "One shared WebSocket connection per browser session multiplexes Kanban drag-and-drop updates, active presence avatars, typing indicators, and collaborative notes.",
      guarantees: [
        "Zod-validated message frames shared between frontend and server via @kanban/shared",
        "Optimistic local board mutations reconciled with PostgreSQL persistence",
        "Automatic room join/leave cleanup and stale presence pruning",
        "Shared Paper Doc scratchpad synchronized alongside live room chat",
      ],
      ctaLabel: "Launch Kanban Workspace",
      ctaHref: "/playground/kanban",
    },
    {
      id: "rag",
      title: "Vector RAG Document Engine",
      subtitle: "AI & Semantic Retrieval",
      icon: <IconSparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      badge: "pgvector + OpenAI",
      summary:
        "Upload Markdown or text documentation, chunk and embed content into Postgres vector columns, and ask grounded questions with numbered source citations.",
      guarantees: [
        "Heading-aware document chunking and embedding generation pipeline",
        "Cosine distance similarity search powered by PostgreSQL pgvector",
        "Citation chips mapping AI answers directly back to uploaded source chunks",
        "Authenticated URL scraping into clean Markdown for knowledge ingestion",
      ],
      ctaLabel: "Open RAG Workspace",
      ctaHref: "/playground/document",
    },
    {
      id: "canvas",
      title: "Infinite Collaborative Code Canvas",
      subtitle: "Developer Tooling UI",
      icon: <IconCode className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      badge: "React Flow + Monaco",
      summary:
        "An infinite spatial workspace where draggable nodes host live Monaco code editors and imported project folder trees sync across collaborators.",
      guarantees: [
        "Memoized custom React Flow nodes preventing canvas re-render thrashing",
        "Multi-language Monaco syntax highlighting with real-time operation diffs",
        "Local directory AST import via the browser File System Access API",
        "Session-authenticated canvas identity and room-scoped collaboration",
      ],
      ctaLabel: "Open Code Canvas",
      ctaHref: "/playground/whiteboard",
    },
  ];

  const active = pillars[selectedIdx];

  return (
    <section id="highlights" className="py-20 border-t border-[var(--border)] relative bg-[var(--surface)]">
      <div className="portfolio-container">
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
            <span>08.</span>
            <span>Production Architecture Spotlight</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
            Deep Dive: Systems &amp; Guarantees
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Explore the core engineering pillars powering this monorepo — from tenant-isolated authentication to real-time synchronization and AI search.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Selector Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {pillars.map((item, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-md"
                      : "border-[var(--border)] bg-[var(--card)] hover:border-[var(--muted-dark)] hover:bg-[var(--card-hover)]"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-[var(--accent)]">
                        {item.subtitle}
                      </div>
                      <div className="text-base font-bold text-[var(--foreground)] truncate">
                        {item.title}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] shrink-0 hidden sm:inline-flex">
                    {item.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xl shadow-black/10">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    {active.icon}
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                      {active.subtitle}
                    </div>
                    <h3 className="text-xl font-bold text-[var(--foreground)]">
                      {active.title}
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  {active.badge}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                {active.summary}
              </p>

              <div className="space-y-3 pt-1">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--muted-dark)]">
                  Implementation Guarantees
                </div>
                <ul className="space-y-2.5">
                  {active.guarantees.map((g) => (
                    <li key={g} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--foreground)]">
                      <span className="mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0">
                        <IconCheck className="w-4 h-4" />
                      </span>
                      <span className="leading-relaxed text-[var(--muted)]">{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono text-[var(--muted-dark)]">
                Protected by session &amp; role verification
              </span>
              <Link
                href={active.ctaHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 hover:from-sky-500 hover:to-indigo-500 dark:hover:from-sky-400 dark:hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-sky-600/20 transition-all whitespace-nowrap"
              >
                <span>{active.ctaLabel}</span>
                <IconArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
