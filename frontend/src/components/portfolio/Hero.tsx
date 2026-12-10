"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconGithub,
  IconLinkedin,
  IconMail,
} from "./Icons";

type SnapshotTab = "overview" | "systems" | "credentials";

const CAREER_METRICS = [
  { value: "6+ Years", label: "Frontend & Full-Stack" },
  { value: "Ekbana", label: "Current • Cloud / Frontend" },
  { value: "4+ Years", label: "Frontend Lead @ Treeleaf" },
  { value: "6+ Apps", label: "Production Platforms Shipped" },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState<SnapshotTab>("overview");

  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[var(--border)] bg-[var(--background)]">
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
      />

      <div className="portfolio-container relative z-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Personal Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] text-xs font-medium text-[var(--muted)] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="text-[var(--foreground)] font-semibold">
                Ekbana Solutions
              </span>
              <span className="text-[var(--muted-dark)]">&middot;</span>
              <span>Cloud / Frontend Engineer (June 2026 — Present)</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[var(--foreground)] leading-[1.08]">
                Hi, I&apos;m Rabin Neupane.
                <span className="block mt-2 text-2xl sm:text-3xl lg:text-[2rem] font-semibold text-[var(--muted)] leading-snug">
                  I engineer cloud-ready, real-time &amp; collaborative web software.
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl">
              Cloud &amp; Frontend Engineer with 6+ years building scalable products with{" "}
              <span className="text-[var(--foreground)] font-medium">
                React, Next.js, TypeScript, Redux, Zustand, and TanStack Query
              </span>
              . Previously Frontend Team Lead at{" "}
              <span className="text-[var(--foreground)] font-medium">
                Treeleaf Technologies
              </span>{" "}
              delivering AI workflows, MQTT &amp; Protobuf messaging, WebRTC calling, Google Docs-style editors, and desktop apps.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 font-semibold text-sm shadow-sm transition-colors whitespace-nowrap"
              >
                <span>Explore Projects</span>
                <IconArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#experience"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:bg-[var(--surface)] font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>Career Timeline</span>
              </a>

              <Link
                href="/playground"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>Live Workspace</span>
                <IconArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Direct Contact Strip */}
            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
              <a
                href="mailto:neupane.rabin11@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-[var(--foreground)] transition-colors"
              >
                <IconMail className="w-4 h-4 text-[var(--accent)]" />
                <span>neupane.rabin11@gmail.com</span>
              </a>
              <a
                href="https://github.com/raveen11"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--foreground)] transition-colors"
              >
                <IconGithub className="w-4 h-4" />
                <span>github.com/raveen11</span>
              </a>
              <a
                href="https://linkedin.com/in/raveen11"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--foreground)] transition-colors"
              >
                <IconLinkedin className="w-4 h-4" />
                <span>linkedin.com/in/raveen11</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Engineering Profile Card */}
          <div className="lg:col-span-5">
            <div className="card-elevated rounded-2xl overflow-hidden">
              {/* Card Top Identity Header */}
              <div className="p-5 border-b border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-mono text-sm font-bold flex items-center justify-center shrink-0">
                    RN
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--foreground)]">
                      Rabin Neupane
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      Kathmandu, Nepal &middot; +977 9842510254
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] shrink-0">
                  CV Profile
                </span>
              </div>

              {/* Interactive Snapshot Tabs */}
              <div className="px-5 pt-4 border-b border-[var(--border-subtle)] flex gap-1.5">
                {(
                  [
                    { id: "overview", label: "Current & Past" },
                    { id: "systems", label: "Production Work" },
                    { id: "credentials", label: "Stack & Degree" },
                  ] as const
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3 py-2 text-xs font-semibold rounded-t-lg border-b-2 transition-colors ${
                        active
                          ? "border-[var(--accent)] text-[var(--foreground)] bg-[var(--surface)]/60"
                          : "border-transparent text-[var(--muted)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="p-5 min-h-[250px] flex flex-col justify-between gap-4">
                {activeTab === "overview" && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-[var(--accent)]">
                          June 2026 — Present
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          Current
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[var(--foreground)]">
                        Cloud / Frontend Engineer
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        Ekbana Solutions &middot; Cloud-integrated React &amp; Next.js engineering
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1">
                      <span className="text-xs font-mono text-[var(--muted-dark)]">
                        Dec 2021 — Feb 2026
                      </span>
                      <p className="text-sm font-bold text-[var(--foreground)]">
                        Software Engineer I / Frontend Team Lead
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        Treeleaf Technologies &middot; AI Workflows, Paper Editor, MQTT, WebRTC
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1">
                      <span className="text-xs font-mono text-[var(--muted-dark)]">
                        Jan 2020 — Nov 2021
                      </span>
                      <p className="text-sm font-bold text-[var(--foreground)]">
                        ReactJS Developer
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        Asterdio Inc. &amp; Skyward Nepal &middot; SaaS &amp; eCommerce platforms
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "systems" && (
                  <div className="space-y-3">
                    {[
                      {
                        name: "Anydone Collaboration & PM",
                        meta: "Paper Editor • MQTT / Protobuf • WebRTC • Electron / Tauri",
                        href: "https://app.anydone.com",
                      },
                      {
                        name: "Flowcess.ai Automation",
                        meta: "AI Agents • Visual Workflow Console • Chat Plugin",
                        href: "https://flowcess.ai",
                      },
                      {
                        name: "Buyparts24, BuyGro & Basobaas",
                        meta: "Production React + Redux Commerce & Real Estate SaaS",
                        href: "https://buyparts24.com",
                      },
                      {
                        name: "Interactive Engineering Playground",
                        meta: "Live Kanban, Chat, Paper Editor, Canvas & Repo Inspector",
                        href: "/playground",
                        internal: true,
                      },
                    ].map((sys) => (
                      <div
                        key={sys.name}
                        className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[var(--foreground)]">
                            {sys.name}
                          </p>
                          <p className="text-xs text-[var(--muted)] mt-0.5">
                            {sys.meta}
                          </p>
                        </div>
                        {sys.internal ? (
                          <Link
                            href={sys.href}
                            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--accent)] hover:border-[var(--accent-border)] shrink-0"
                            aria-label={`Open ${sys.name}`}
                          >
                            <IconArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        ) : (
                          <a
                            href={sys.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--accent)] hover:border-[var(--accent-border)] shrink-0"
                            aria-label={`Visit ${sys.name}`}
                          >
                            <IconArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "credentials" && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
                        Education (2016 — 2021)
                      </span>
                      <p className="text-sm font-bold text-[var(--foreground)]">
                        BSc Computer Science &amp; Information Technology
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        Tribhuwan University &middot; Kathmandu, Nepal
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted-dark)]">
                        Core Engineering Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "ReactJS",
                          "Next.js",
                          "TypeScript",
                          "Redux / Zustand",
                          "React Query",
                          "MQTT & Protobuf",
                          "WebRTC / Janus",
                          "Electron / Tauri",
                          "Microfrontends",
                          "Vite",
                          "AWS / Docker",
                          "Jest & RTL",
                        ].map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--muted)]">
                  <span>Updated for Ekbana Solutions role</span>
                  <a
                    href="#contact"
                    className="font-semibold text-[var(--accent)] hover:underline"
                  >
                    Get in touch &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Career Highlights Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CAREER_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-4 rounded-xl border border-[var(--border)] bg-[var(--card)] flex flex-col gap-1"
            >
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
                {metric.value}
              </span>
              <span className="text-xs font-medium text-[var(--muted)]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
