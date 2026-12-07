"use client";

import { useState } from "react";

export default function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const stackCategories = [
    {
      category: "Frontend & UI",
      description: "Building reactive, accessible, and high-performance interfaces",
      accent: "text-sky-600 dark:text-sky-400",
      items: [
        { name: "React 19", level: "Core" },
        { name: "Next.js 15", level: "Core" },
        { name: "TypeScript", level: "Core" },
        { name: "Tailwind CSS", level: "Core" },
        { name: "React Flow", level: "Canvas" },
        { name: "Monaco Editor", level: "Editor" },
      ],
    },
    {
      category: "Backend & Realtime",
      description: "Constructing robust server routers, APIs, and event multiplexers",
      accent: "text-emerald-600 dark:text-emerald-400",
      items: [
        { name: "Node.js", level: "Core" },
        { name: "Express 5", level: "Core" },
        { name: "WebSockets (ws)", level: "Core" },
        { name: "REST APIs", level: "Core" },
        { name: "Zod Validation", level: "Schema" },
        { name: "JWT & Cookie Auth", level: "Security" },
      ],
    },
    {
      category: "Database & Storage",
      description: "Data modeling, schema migrations, and client-side persistence",
      accent: "text-indigo-600 dark:text-indigo-400",
      items: [
        { name: "PostgreSQL", level: "Relational" },
        { name: "Prisma ORM", level: "Migrations" },
        { name: "Supabase", level: "Cloud DB" },
        { name: "IndexedDB", level: "Local Cache" },
      ],
    },
    {
      category: "AI & Vector Search",
      description: "Grounding LLMs with real developer documentation & context",
      accent: "text-purple-600 dark:text-purple-400",
      items: [
        { name: "OpenAI API", level: "LLM" },
        { name: "pgvector Embeddings", level: "Search" },
        { name: "RAG Pipelines", level: "Context" },
        { name: "Markdown GFM", level: "Parser" },
      ],
    },
    {
      category: "Tooling & DevOps",
      description: "Monorepo management, automated testing, and CI/CD workflows",
      accent: "text-amber-600 dark:text-amber-400",
      items: [
        { name: "pnpm Workspaces", level: "Monorepo" },
        { name: "Jest & Testing Lib", level: "Unit Tests" },
        { name: "Git & GitHub", level: "VCS" },
        { name: "GitHub Actions", level: "CI/CD" },
        { name: "Docker", level: "Containers" },
        { name: "ESLint & Prettier", level: "Quality" },
      ],
    },
  ];

  const filterLabels = ["All", ...stackCategories.map((c) => c.category)];
  const visibleCategories =
    selectedCategory === "All"
      ? stackCategories
      : stackCategories.filter((c) => c.category === selectedCategory);

  return (
    <section id="tech-stack" className="py-20 border-t border-[var(--border)] relative">
      <div className="portfolio-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
              <span>09.</span>
              <span>Technologies &amp; Tools</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
              Technical Stack
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              Technologies, libraries, and protocols I use to build scalable, type-safe full-stack software.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterLabels.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedCategory(label)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition-all whitespace-nowrap ${
                  selectedCategory === label
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Stack Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((cat) => (
            <div
              key={cat.category}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-5 hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-all flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-2">
                <h3 className={`text-base font-bold font-mono ${cat.accent}`}>
                  {cat.category}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                {cat.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--border)] bg-[var(--background)] text-xs font-mono"
                  >
                    <span className="text-[var(--foreground)] font-semibold">{tech.name}</span>
                    <span className="text-[10px] text-[var(--muted-dark)]">• {tech.level}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
