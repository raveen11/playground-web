"use client";

import { useState } from "react";
import Link from "next/link";
import {
  IconCode,
  IconSparkles,
  IconNetwork,
  IconShield,
  IconArrowUpRight,
  IconGithub,
  IconFolder,
} from "./Icons";

type ProjectCategory = "All" | "Realtime" | "AI & RAG" | "Developer Tools";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const projects: {
    title: string;
    category: Exclude<ProjectCategory, "All">;
    description: string;
    tags: string[];
    link: string;
    github: string;
    icon: React.ReactNode;
    highlight: string;
  }[] = [
    {
      title: "Collaborative Code Canvas",
      category: "Developer Tools",
      description:
        "Infinite node-based canvas powered by React Flow and embedded Monaco code editors. Enables multi-user simultaneous code writing, language syntax switching, and folder structure import.",
      tags: ["React Flow", "Monaco Editor", "WebSockets", "AST Tree"],
      link: "/playground/whiteboard",
      github: "https://github.com/raveen11/playground-web",
      icon: <IconCode className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      highlight: "Infinite Canvas + Monaco",
    },
    {
      title: "RAG Document Intelligence",
      category: "AI & RAG",
      description:
        "Retrieval-Augmented Generation engine for developer documentation. Ingests Markdown files, computes vector embeddings, and enables conversational AI question answering with context grounding.",
      tags: ["OpenAI API", "Vector Embeddings", "PostgreSQL", "Markdown GFM"],
      link: "/playground/document",
      github: "https://github.com/raveen11/playground-web",
      icon: <IconSparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      highlight: "Vector Search & Retrieval",
    },
    {
      title: "WebSocket Multiplexer & Room Router",
      category: "Realtime",
      description:
        "Custom WebSocket backend gateway that multiplexes multiple feature streams (Kanban sync, presence, live chat, shared paper doc) over a single persistent TCP connection per client.",
      tags: ["Node.js", "WebSockets", "Zod Validation", "Event Emitters"],
      link: "/playground/kanban",
      github: "https://github.com/raveen11/playground-web",
      icon: <IconNetwork className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      highlight: "Single-Pipe Multi-Room",
    },
    {
      title: "Multi-Tenant Auth & Role Engine",
      category: "Developer Tools",
      description:
        "Enterprise access management with company scoping, HTTP-only secure cookie sessions, user invite verification tokens, and role-based permissions (Super Admin, Company Admin, Editor, Viewer).",
      tags: ["Express", "Prisma ORM", "PostgreSQL", "JWT & Cookies"],
      link: "/playground/team",
      github: "https://github.com/raveen11/playground-web",
      icon: <IconShield className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      highlight: "Role-Based Access Control",
    },
    {
      title: "Local Project Folder Importer",
      category: "Developer Tools",
      description:
        "Client-side file system directory parsing engine using the File System Access API to convert raw local folder trees into interactive visual node networks.",
      tags: ["TypeScript", "File System API", "Recursive AST", "Tree View"],
      link: "/playground/importer",
      github: "https://github.com/raveen11/playground-web",
      icon: <IconFolder className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      highlight: "Directory to Node Graph",
    },
    {
      title: "Interactive Multiplayer Card Game",
      category: "Realtime",
      description:
        "Real-time multiplayer card match room with lobby creation, live player presence, turn enforcement, and synchronized pile/deck state over WebSockets.",
      tags: ["WebSockets", "Presence", "State Machine", "TypeScript"],
      link: "/playground/game",
      github: "https://github.com/raveen11/playground-web",
      icon: <IconCode className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />,
      highlight: "Realtime Room Game",
    },
  ];

  const categories: ProjectCategory[] = ["All", "Realtime", "AI & RAG", "Developer Tools"];
  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 border-t border-[var(--border)] relative">
      <div className="portfolio-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
              <span>04.</span>
              <span>Engineering Case Studies</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
              Projects &amp; Systems
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              Focused engineering projects exploring realtime protocols, developer interfaces, and distributed systems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold border transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 text-white border-transparent shadow-md shadow-sky-600/20"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent-border)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-all flex flex-col justify-between gap-6 shadow-md shadow-black/5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    {project.icon}
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[var(--background)] border border-[var(--border)] text-[var(--accent)] whitespace-nowrap">
                    {project.highlight}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono border border-[var(--border)] bg-[var(--background)] text-[var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Full-sized Action Buttons */}
                <div className="pt-4 border-t border-[var(--border)] flex items-center gap-3">
                  <Link
                    href={project.link}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600/10 dark:bg-sky-500/15 border border-sky-600/30 dark:border-sky-500/30 text-xs font-mono font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-600 hover:text-white dark:hover:bg-sky-500 dark:hover:text-white transition-all whitespace-nowrap"
                  >
                    <span>Launch App</span>
                    <IconArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)] text-xs font-mono font-semibold text-[var(--foreground)] hover:border-[var(--accent)] hover:bg-[var(--card-hover)] transition-colors whitespace-nowrap"
                  >
                    <IconGithub className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
