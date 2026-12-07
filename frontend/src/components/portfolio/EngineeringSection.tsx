"use client";

import { useState } from "react";
import {
  IconLayers,
  IconServer,
  IconZap,
  IconDatabase,
  IconSparkles,
  IconShield,
  IconTerminal,
  IconCpu,
  IconCode,
} from "./Icons";

export default function EngineeringSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const engineeringPrinciples = [
    {
      title: "Frontend Architecture",
      icon: <IconLayers className="w-4 h-4 text-sky-600 dark:text-sky-400" />,
      desc: "Modular component hierarchies, strict TypeScript contracts, reusable design systems, and responsive layout patterns.",
    },
    {
      title: "Backend & REST APIs",
      icon: <IconServer className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
      desc: "Node.js and Express services with type-safe route controllers, Zod payload validation, and clean layered service architecture.",
    },
    {
      title: "Realtime Systems & WebSockets",
      icon: <IconZap className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
      desc: "Bi-directional event multiplexing, optimistic client updates, heartbeat liveness timers, and room-scoped pub/sub routing.",
    },
    {
      title: "Database Design & ORM",
      icon: <IconDatabase className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
      desc: "Relational modeling in PostgreSQL, indexed foreign keys, Prisma migrations, and atomic ACID transaction boundaries.",
    },
    {
      title: "AI & RAG Ingestion",
      icon: <IconSparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
      desc: "Vector chunking strategies, embedding generation via OpenAI, cosine similarity retrieval, and Markdown context augmentation.",
    },
    {
      title: "Security & Multi-Tenancy",
      icon: <IconShield className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
      desc: "HTTP-only secure cookie sessions, company-scoped queries, token signing, and granular role authorization checks.",
    },
    {
      title: "Performance & Optimizations",
      icon: <IconCpu className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />,
      desc: "Next.js dynamic imports, lazy Monaco loading, memoized canvas rendering, and minimized bundle sizes.",
    },
    {
      title: "Tooling & DX",
      icon: <IconTerminal className="w-4 h-4 text-lime-600 dark:text-lime-400" />,
      desc: "pnpm monorepo workspaces, shared schemas, zero-drift contract testing, and strict TypeScript compiler settings.",
    },
  ];

  const architectureFlow = [
    {
      label: "1. Client Layer",
      subtitle: "Next.js 15 & React 19",
      details:
        "Renders responsive Kanban boards, React Flow canvas, Monaco code editors, and RAG search UI. Protected by Edge Middleware and AuthGuard.",
      tech: "Next.js, React, Tailwind CSS, React Flow, Monaco",
    },
    {
      label: "2. Transport Gateway",
      subtitle: "HTTP REST + WebSocket Hub",
      details:
        "Single persistent WebSocket connection multiplexes Board, Chat, Presence, and Paper Doc messages over unified frame protocol with cookie auth.",
      tech: "WebSocket Client, Fetch API, HttpOnly Cookies",
    },
    {
      label: "3. Server Engine",
      subtitle: "Node.js & Express Router",
      details:
        "Enforces JWT + role guards on every API route, manages room lifecycles, in-memory presence maps, Zod validation, and message broadcasting.",
      tech: "Node.js, Express 5, ws, Zod Schemas",
    },
    {
      label: "4. Storage & AI Layer",
      subtitle: "PostgreSQL, Prisma & Vector Embeddings",
      details:
        "Stores users, companies, boards, tickets, and document embeddings. Handles vector similarity lookups and conversational AI context.",
      tech: "PostgreSQL (Supabase), Prisma ORM, OpenAI RAG",
    },
  ];

  return (
    <section id="engineering" className="py-20 border-t border-[var(--border)] relative">
      <div className="portfolio-container">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
            <span>05.</span>
            <span>Engineering Principles</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
            How I Build Software
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            A methodical approach prioritizing predictable state, modular boundaries, type safety,
            and reliable asynchronous architectures.
          </p>
        </div>

        {/* 8-card Engineering Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {engineeringPrinciples.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-all flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-bold text-[var(--foreground)] tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Architecture Visualization Panel */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden shadow-2xl shadow-black/15">
          <div className="px-6 py-4 border-b border-slate-800 bg-[var(--code-bg)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm text-white">
              <IconCode className="w-4 h-4 text-sky-400" />
              <span className="font-semibold">System Architecture: Playground Web Monorepo</span>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Data Flow &amp; Multiplexing
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Architecture Pipeline Flow */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
              {architectureFlow.map((step, idx) => (
                <button
                  key={step.label}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all ${
                    activeStep === idx
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-md"
                      : "border-[var(--border)] bg-[var(--background)] hover:border-[var(--muted-dark)]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent)]">
                      {step.label}
                    </span>
                    {idx < 3 && (
                      <span className="hidden lg:inline font-mono text-xs text-[var(--muted-dark)]">
                        →
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold text-[var(--foreground)]">
                    {step.subtitle}
                  </div>
                  <div className="mt-2 text-xs font-mono text-[var(--muted)] truncate">
                    {step.tech}
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Step Deep Dive Card */}
            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                  <span className="text-sm font-mono font-bold text-[var(--foreground)]">
                    {architectureFlow[activeStep].label}: {architectureFlow[activeStep].subtitle}
                  </span>
                </div>
                <span className="text-xs font-mono text-[var(--accent)]">
                  Tech: {architectureFlow[activeStep].tech}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                {architectureFlow[activeStep].details}
              </p>
            </div>

            {/* Realtime WebSocket Protocol Spec Visualizer */}
            <div className="p-5 rounded-2xl border border-slate-800 bg-[var(--code-bg)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-white font-semibold flex items-center gap-2">
                  <IconZap className="w-4 h-4 text-amber-400" />
                  Realtime Multiplexing Protocol (WORKFLOW.md)
                </span>
                <span className="text-xs text-slate-400">Single TCP Pipe • Room Subscriptions</span>
              </div>

              <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 font-mono text-xs text-[var(--code-fg)] overflow-x-auto leading-relaxed">
                <div className="text-slate-500">{"// 1. Client connects once and introduces session"}</div>
                <div>
                  <span className="text-sky-400">send</span>(&#123; type:{" "}
                  <span className="text-emerald-300">&quot;room:join&quot;</span>, boardId:{" "}
                  <span className="text-amber-300">&quot;workspace-uuid&quot;</span>, user: &#123; id, name, role &#125; &#125;)
                </div>
                <div className="mt-2 text-slate-500">{"// 2. Server acknowledges and synchronizes initial snapshot"}</div>
                <div>
                  <span className="text-purple-400">emit</span>(&#123; type:{" "}
                  <span className="text-emerald-300">&quot;sync:state&quot;</span>, columns: [...], cards: [...] &#125;)
                </div>
                <div>
                  <span className="text-purple-400">emit</span>(&#123; type:{" "}
                  <span className="text-emerald-300">&quot;presence:update&quot;</span>, users: [...] &#125;)
                </div>
                <div className="mt-2 text-slate-500">{"// 3. Client and server exchange incremental deltas"}</div>
                <div>
                  <span className="text-sky-400">send</span>(&#123; type:{" "}
                  <span className="text-emerald-300">&quot;card:move&quot;</span>, cardId, toColumnId, targetIndex &#125;)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
