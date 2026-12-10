"use client";

import { useState } from "react";
import Link from "next/link";
import { IconArrowRight, IconArrowUpRight } from "@/components/portfolio/Icons";

type Category = "All" | "SaaS & AI" | "Real-Time" | "eCommerce & Portals";

type VisualVariant = "anydone" | "flowcess" | "buyparts" | "buygro" | "basobaas" | "skyward";

interface ResumeProject {
  name: string;
  organization: string;
  role: string;
  category: Exclude<Category, "All">;
  variant: VisualVariant;
  domainLabel: string;
  url?: string;
  demoHref?: string;
  summary: string;
  features: string[];
  stack: string[];
}

const PROJECTS: ResumeProject[] = [
  {
    name: "Anydone Collaboration & PM Platform",
    organization: "Treeleaf Technologies",
    role: "Frontend Team Lead (ReactJS)",
    category: "Real-Time",
    variant: "anydone",
    domainLabel: "app.anydone.com",
    url: "https://app.anydone.com",
    demoHref: "/playground/paper",
    summary:
      "Enterprise project management, collaborative document authoring, and real-time team communication platform spanning web and desktop.",
    features: [
      "Engineered a Google Docs-style collaborative Paper Editor alongside integrated project and Kanban boards.",
      "Implemented real-time messaging with MQTT and Google Protobuf plus WebRTC / Janus audio-video calling.",
      "Built native cross-platform desktop clients with ElectronJS and Tauri alongside Microfrontend modules.",
    ],
    stack: ["ReactJS", "TypeScript", "MQTT", "Protobuf", "WebRTC / Janus", "ElectronJS", "Tauri"],
  },
  {
    name: "Flowcess AI Agents & Workflow Platform",
    organization: "Treeleaf Technologies",
    role: "Frontend Team Lead (ReactJS)",
    category: "SaaS & AI",
    variant: "flowcess",
    domainLabel: "flowcess.ai",
    url: "https://flowcess.ai",
    demoHref: "/playground/whiteboard",
    summary:
      "AI automation builder and embeddable conversational chat widget enabling teams to design and deploy multi-step AI agent workflows.",
    features: [
      "Built node-based workflow builders and automation consoles for orchestrating and monitoring AI agents.",
      "Created an embeddable AI-integrated chat plugin deployable onto external customer sites and portals.",
      "Migrated legacy CRA (Webpack) tooling to Vite and modularized shared UI component libraries.",
    ],
    stack: ["ReactJS", "Next.js", "Redux Toolkit", "Zustand", "Vite", "AI Chat Plugin"],
  },
  {
    name: "Buyparts24 Auto Parts Marketplace",
    organization: "Asterdio Inc.",
    role: "ReactJS Developer",
    category: "eCommerce & Portals",
    variant: "buyparts",
    domainLabel: "buyparts24.com",
    url: "https://buyparts24.com",
    summary:
      "High-volume online automotive parts storefront featuring vehicle fitment filtering, multi-category catalog search, and checkout flows.",
    features: [
      "Built reusable catalog, filtering, cart, and order management components with ReactJS and Redux.",
      "Integrated RESTful inventory APIs and tuned rendering performance across dense parts listings.",
    ],
    stack: ["ReactJS", "Redux", "REST APIs", "JavaScript", "CSS3"],
  },
  {
    name: "BuyGro Online Grocery & Retail",
    organization: "Asterdio Inc.",
    role: "ReactJS Developer",
    category: "eCommerce & Portals",
    variant: "buygro",
    domainLabel: "buygro.com",
    url: "https://buygro.com",
    summary:
      "Consumer and wholesale online grocery marketplace built for fast catalog browsing, responsive mobile UX, and stateful cart sync.",
    features: [
      "Developed dynamic product shelves, category navigation, and stateful cart workflows using Redux.",
      "Optimized bundle splitting and responsive layout consistency across mobile and desktop viewports.",
    ],
    stack: ["ReactJS", "Redux", "REST APIs", "Ant Design"],
  },
  {
    name: "Basobaas Real Estate SaaS Platform",
    organization: "Asterdio Inc.",
    role: "ReactJS Developer",
    category: "eCommerce & Portals",
    variant: "basobaas",
    domainLabel: "basobaas.com",
    url: "https://basobaas.com",
    summary:
      "Property discovery and agency management SaaS serving home buyers, renters, and real-estate agencies.",
    features: [
      "Implemented multi-criteria property search, rich listing detail pages, and agency dashboard workflows.",
      "Standardized shared UI primitives and streamlined REST API data fetching across listing views.",
    ],
    stack: ["ReactJS", "Redux", "JavaScript (ES6+)", "REST APIs"],
  },
  {
    name: "Skyward Nepal Educational Portal",
    organization: "Skyward Nepal (Freelance)",
    role: "ReactJS Developer",
    category: "eCommerce & Portals",
    variant: "skyward",
    domainLabel: "skyward-nepal.portal",
    summary:
      "Responsive web portal for students and educators featuring course directories, learning resources, and mobile-first navigation.",
    features: [
      "Built accessible, responsive interfaces with ReactJS, Bootstrap, and custom CSS architecture.",
      "Focused on clean semantic component design and lightweight asset delivery.",
    ],
    stack: ["ReactJS", "Bootstrap", "HTML5", "CSS3"],
  },
];

const CATEGORIES: Category[] = ["All", "SaaS & AI", "Real-Time", "eCommerce & Portals"];

function ProjectPreview({ variant, domain }: { variant: VisualVariant; domain: string }) {
  return (
    <div className="rounded-t-2xl border-b border-[var(--border)] bg-[var(--surface)] overflow-hidden">
      {/* Minimal Browser Chrome Bar */}
      <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border)]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--border)]" />
        </div>
        <span className="px-2.5 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] text-[11px] font-mono text-[var(--muted)] truncate">
          {domain}
        </span>
        <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
          Shipped
        </span>
      </div>

      {/* Tailored Architectural Thumbnail */}
      <div className="p-4 h-36 flex items-center justify-center bg-dot-matrix">
        {variant === "anydone" && (
          <div className="w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="font-semibold text-[var(--foreground)]">Anydone Workspace</span>
              <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  MQTT Live
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
                  WebRTC
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
              <div className="p-2 rounded bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--muted)]">
                Paper Doc
              </div>
              <div className="p-2 rounded bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--muted)]">
                PM Kanban
              </div>
              <div className="p-2 rounded bg-[var(--surface)] border border-[var(--border-subtle)] text-[var(--muted)]">
                Desktop App
              </div>
            </div>
          </div>
        )}

        {variant === "flowcess" && (
          <div className="w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="font-semibold text-[var(--foreground)]">Agent Workflow Graph</span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
                Embed Chat
              </span>
            </div>
            <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono">
              <span className="px-2 py-1.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)]">
                Trigger
              </span>
              <span className="h-px flex-1 bg-[var(--accent)]" />
              <span className="px-2 py-1.5 rounded bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] font-semibold">
                AI Agent
              </span>
              <span className="h-px flex-1 bg-[var(--accent)]" />
              <span className="px-2 py-1.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)]">
                Webhook
              </span>
            </div>
          </div>
        )}

        {(variant === "buyparts" || variant === "buygro" || variant === "basobaas" || variant === "skyward") && (
          <div className="w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 shadow-sm space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span className="font-semibold text-[var(--foreground)] truncate">
                {variant === "buyparts" && "Vehicle Fitment & Catalog"}
                {variant === "buygro" && "Storefront & Cart Sync"}
                {variant === "basobaas" && "Property Discovery SaaS"}
                {variant === "skyward" && "Course & Student Portal"}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] shrink-0">
                ReactJS
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-9 rounded bg-[var(--surface)] border border-[var(--border-subtle)] p-1.5 flex flex-col justify-between">
                <div className="h-1.5 w-3/4 rounded bg-[var(--border)]" />
                <div className="h-1.5 w-1/2 rounded bg-[var(--accent-border)]" />
              </div>
              <div className="h-9 rounded bg-[var(--surface)] border border-[var(--border-subtle)] p-1.5 flex flex-col justify-between">
                <div className="h-1.5 w-4/5 rounded bg-[var(--border)]" />
                <div className="h-1.5 w-2/3 rounded bg-[var(--accent-border)]" />
              </div>
              <div className="h-9 rounded bg-[var(--surface)] border border-[var(--border-subtle)] p-1.5 flex flex-col justify-between">
                <div className="h-1.5 w-2/3 rounded bg-[var(--border)]" />
                <div className="h-1.5 w-1/2 rounded bg-[var(--accent-border)]" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="portfolio-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] mb-2">
              Production Work &amp; Features Built
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Featured Projects
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl border border-[var(--border)] bg-[var(--card)]"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    active
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-sm"
                      : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visibleProjects.map((project) => (
            <article
              key={project.name}
              className="card-elevated rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-0.5"
            >
              <div>
                <ProjectPreview variant={project.variant} domain={project.domainLabel} />

                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-semibold text-[var(--accent)]">
                          {project.organization}
                        </span>
                        <span className="text-xs text-[var(--muted-dark)]">&middot;</span>
                        <span className="text-xs text-[var(--muted)]">{project.role}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[var(--foreground)]">
                        {project.name}
                      </h3>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] shrink-0">
                      {project.category}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {project.summary}
                  </p>

                  <ul className="space-y-1.5 text-sm text-[var(--muted)]">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--surface)]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--card)] border border-[var(--border)] text-[var(--muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {project.demoHref && (
                    <Link
                      href={project.demoHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                    >
                      Demo
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors"
                    >
                      Visit
                      <IconArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
