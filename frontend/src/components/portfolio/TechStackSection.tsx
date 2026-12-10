"use client";

import {
  IconCode,
  IconDatabase,
  IconServer,
  IconTerminal,
} from "@/components/portfolio/Icons";

const SKILL_GROUPS = [
  {
    icon: IconCode,
    accentClass: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
    title: "Frontend & Architecture",
    items: [
      "ReactJS",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux (Thunk / Saga / Toolkit)",
      "Zustand",
      "React Query (TanStack)",
      "Context API & Hooks",
      "React Native",
      "Microfrontend Architecture",
      "Material UI & Ant Design",
      "Bootstrap, HTML5 & CSS3",
    ],
  },
  {
    icon: IconTerminal,
    accentClass: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    title: "Real-Time, Desktop & AI",
    items: [
      "MQTT Messaging",
      "Google Protobuf",
      "WebRTC & Janus Call",
      "ElectronJS Desktop Apps",
      "Tauri Desktop Apps",
      "AI Agent Workflow Builders",
      "Embeddable AI Chat Plugins",
      "Collaborative Paper Editors",
      "Vite & CRA Migration",
    ],
  },
  {
    icon: IconDatabase,
    accentClass: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
    title: "Backend & Databases",
    items: [
      "Node.js (Basics)",
      "REST API & Spring Integration",
      "MongoDB",
      "MySQL",
      "PostgreSQL / Prisma",
      "OOP Design Patterns",
    ],
  },
  {
    icon: IconServer,
    accentClass: "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    title: "Cloud, Tooling & Testing",
    items: [
      "AWS (Basics)",
      "Docker (Familiar)",
      "Git & GitHub",
      "Jest",
      "React Testing Library",
      "Netlify & Heroku",
      "Jira & Slack",
    ],
  },
];

export default function TechStackSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-b border-[var(--border)] bg-[var(--background)]"
    >
      <div className="portfolio-container space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] mb-2">
              Technical Toolkit
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Skills &amp; Education
            </h2>
          </div>
          <p className="text-sm text-[var(--muted)] max-w-md">
            Core languages, state managers, real-time protocols, cloud tooling, and testing libraries used in production.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="card-elevated rounded-2xl p-5 space-y-4 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-[var(--border-subtle)]">
                  <div
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${group.accentClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-[var(--foreground)]">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)]/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Academic Education Card */}
        <div className="card-elevated rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-mono text-xs font-bold flex items-center justify-center shrink-0">
              TU
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                Education
              </p>
              <h3 className="text-base sm:text-lg font-bold text-[var(--foreground)]">
                Bachelor in Computer Science and Information Technology (BSc CSIT)
              </h3>
              <p className="text-sm text-[var(--muted)]">
                Tribhuwan University &middot; Kathmandu, Nepal
              </p>
            </div>
          </div>

          <span className="px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-xs font-mono font-semibold text-[var(--foreground)] shrink-0 self-start sm:self-center">
            2016 — 2021
          </span>
        </div>
      </div>
    </section>
  );
}
