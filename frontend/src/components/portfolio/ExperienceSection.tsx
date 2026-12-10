"use client";

import { IconArrowUpRight } from "@/components/portfolio/Icons";

interface Role {
  monogram: string;
  monogramClass: string;
  company: string;
  title: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  links?: { label: string; href: string }[];
}

const EXPERIENCE: Role[] = [
  {
    monogram: "ES",
    monogramClass: "bg-blue-600 text-white dark:bg-blue-500",
    company: "Ekbana Solutions",
    title: "Cloud / Frontend Engineer",
    period: "June 2026 — Present",
    location: "Kathmandu, Nepal",
    current: true,
    summary:
      "Designing and shipping resilient frontend architectures and cloud-integrated web workflows with modern React, Next.js, and TypeScript tooling.",
    highlights: [
      "Architecting modular React and Next.js interfaces backed by cloud services and CI/CD delivery pipelines.",
      "Standardizing TypeScript API contracts, state management, and performance budgets across web applications.",
      "Collaborating across cloud infrastructure and product engineering teams to deliver reliable, observable user experiences.",
    ],
    stack: ["Next.js", "ReactJS", "TypeScript", "Cloud Engineering", "Docker", "AWS"],
  },
  {
    monogram: "TL",
    monogramClass: "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950",
    company: "Treeleaf Technologies Pvt. Ltd.",
    title: "Software Engineer I / Frontend Team Lead (ReactJS)",
    period: "Dec 2021 — Feb 2026",
    location: "Kathmandu, Nepal",
    summary:
      "Led frontend development across AI automation, project management, real-time messaging, and cross-platform desktop applications.",
    highlights: [
      "Led team workflows, code reviews, and delivery schedules while maintaining strict frontend quality standards.",
      "Built applications using React, Redux, Zustand, Redux Toolkit, React Query, Next.js, and TypeScript with OOP design patterns.",
      "Integrated REST APIs and Spring backend endpoints, alongside real-time communication over MQTT and Google Protobuf.",
      "Engineered AI agents, automations, and workflow builders for Flowcess.ai and built an embeddable AI-integrated chat plugin.",
      "Built a full project management suite and a Google Docs-style Paper Editor for the Anydone platform.",
      "Developed cross-platform desktop applications with ElectronJS and Tauri, and implemented WebRTC and Janus video/audio calling.",
      "Architected Microfrontend systems alongside monolithic modules and migrated legacy CRA (Webpack) codebases to Vite.",
    ],
    stack: [
      "ReactJS",
      "TypeScript",
      "Next.js",
      "Redux Toolkit",
      "Zustand",
      "React Query",
      "MQTT",
      "Protobuf",
      "WebRTC / Janus",
      "ElectronJS",
      "Tauri",
      "Vite",
      "Microfrontends",
    ],
    links: [
      { label: "app.anydone.com", href: "https://app.anydone.com" },
      { label: "flowcess.ai", href: "https://flowcess.ai" },
    ],
  },
  {
    monogram: "AS",
    monogramClass: "bg-emerald-600 text-white dark:bg-emerald-500",
    company: "Asterdio Inc.",
    title: "ReactJS Developer / Software Engineer",
    period: "May 2020 — Nov 2021",
    location: "Kathmandu, Nepal",
    summary:
      "Delivered dynamic, reusable ReactJS and Redux user interfaces for commercial SaaS, real-estate, and multi-vendor eCommerce products.",
    highlights: [
      "Built reusable UI components with ReactJS and Redux across customer-facing eCommerce and SaaS platforms.",
      "Integrated RESTful APIs and optimized bundle loading, rendering performance, and cross-browser responsiveness.",
      "Shipped production features for Buyparts24, BuyGro, and Basobaas in close coordination with backend and QA teams.",
    ],
    stack: ["ReactJS", "Redux", "JavaScript (ES6+)", "REST APIs", "Ant Design", "CSS3"],
    links: [
      { label: "buyparts24.com", href: "https://buyparts24.com" },
      { label: "buygro.com", href: "https://buygro.com" },
      { label: "basobaas.com", href: "https://basobaas.com" },
    ],
  },
  {
    monogram: "SN",
    monogramClass: "bg-amber-600 text-white dark:bg-amber-500",
    company: "Skyward Nepal (Freelance)",
    title: "ReactJS Developer",
    period: "Jan 2020 — Apr 2020",
    location: "Remote, Nepal",
    summary:
      "Developed mobile-first educational web portal interfaces focused on responsive layout consistency and clean user flows.",
    highlights: [
      "Implemented responsive UIs for educational portals using ReactJS, Bootstrap, and custom CSS stylesheets.",
      "Focused on clean semantic markup, fast initial loads, and reliable cross-device usability.",
    ],
    stack: ["ReactJS", "Bootstrap", "HTML5", "CSS3", "JavaScript"],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-b border-[var(--border)] bg-[var(--background)]"
    >
      <div className="portfolio-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] mb-2">
              Career Trajectory
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Work Experience
            </h2>
          </div>
          <p className="text-sm text-[var(--muted)] max-w-md">
            Over six years progressing from ReactJS specialist to Frontend Team Lead and Cloud / Frontend Engineer.
          </p>
        </div>

        <div className="relative space-y-6">
          {EXPERIENCE.map((role) => (
            <article
              key={`${role.company}-${role.period}`}
              className="card-elevated rounded-2xl p-6 sm:p-8"
            >
              <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
                {/* Left Role Meta Column */}
                <div className="lg:col-span-4 space-y-3 lg:border-r lg:border-[var(--border-subtle)] lg:pr-6">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl font-mono text-xs font-bold flex items-center justify-center shrink-0 shadow-sm ${role.monogramClass}`}
                    >
                      {role.monogram}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[var(--foreground)] leading-snug">
                        {role.company}
                      </h3>
                      <p className="text-xs text-[var(--muted)]">{role.location}</p>
                    </div>
                  </div>

                  <div className="pt-1 space-y-2">
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      {role.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]">
                        {role.period}
                      </span>
                      {role.current && (
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400">
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  {role.links && role.links.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {role.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-border)] text-xs font-medium text-[var(--accent)] transition-colors"
                        >
                          {link.label}
                          <IconArrowUpRight className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Impact & Stack Column */}
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-sm sm:text-base font-medium text-[var(--foreground)] leading-relaxed">
                    {role.summary}
                  </p>

                  <ul className="space-y-2 text-sm text-[var(--muted)]">
                    {role.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                    {role.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
