"use client";

import Link from "next/link";
import {
  IconArrowRight,
  IconCode,
  IconFileText,
  IconLayers,
  IconNetwork,
  IconTerminal,
  IconUsers,
} from "@/components/portfolio/Icons";

const DEMOS = [
  {
    icon: IconLayers,
    title: "Multiplayer Kanban Board",
    route: "/playground/kanban",
    description:
      "Real-time drag-and-drop task management workspace demonstrating optimistic updates, column workflows, and live synchronization.",
    tags: ["WebSocket", "State Sync", "Kanban"],
  },
  {
    icon: IconUsers,
    title: "Real-Time Team Chat",
    route: "/playground/chat",
    description:
      "Dedicated channel messaging interface reflecting production event-driven team communication architecture.",
    tags: ["Live Messaging", "Presence", "Channels"],
  },
  {
    icon: IconFileText,
    title: "Collaborative Paper Editor",
    route: "/playground/paper",
    description:
      "Google Docs-inspired block document authoring workspace built with structured formatting and persistent drafts.",
    tags: ["Rich Editor", "Document Model", "TypeScript"],
  },
  {
    icon: IconCode,
    title: "Interactive Code Whiteboard",
    route: "/playground/whiteboard",
    description:
      "Spatial canvas combining runnable code nodes and visual architecture workflows inside an interactive workspace.",
    tags: ["Canvas", "Node Graph", "React"],
  },
  {
    icon: IconTerminal,
    title: "Document & Markdown Lab",
    route: "/playground/document",
    description:
      "Clean technical writing environment for system specs, engineering notes, and synchronized workspace files.",
    tags: ["Docs", "Markdown", "Next.js"],
  },
  {
    icon: IconNetwork,
    title: "GitHub Repository Inspector",
    route: "/playground/repositories",
    description:
      "Connect and inspect tracked repositories with tabbed commit histories, pull requests, and codebase views.",
    tags: ["GitHub API", "Commits & PRs", "Tabs"],
  },
];

export default function PlaygroundSection() {
  return (
    <section
      id="playground"
      className="py-20 sm:py-24 border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="portfolio-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] mb-2">
              Interactive Engineering Demos
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Try Live Workspace Modules
            </h2>
          </div>

          <Link
            href="/playground"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 text-xs font-semibold shadow-sm transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Launch Full Workspace</span>
            <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mb-8 leading-relaxed">
          In addition to commercial production work, this portfolio includes an interactive full-stack workspace you can sign into and test directly in the browser.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DEMOS.map((demo) => {
            const Icon = demo.icon;
            return (
              <Link
                key={demo.route}
                href={demo.route}
                className="card-elevated group rounded-2xl p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent)]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[11px] font-mono text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors">
                      {demo.route}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                    {demo.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {demo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1.5">
                    {demo.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <IconArrowRight className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
