"use client";

import Link from "next/link";
import {
  IconLayers,
  IconCode,
  IconSparkles,
  IconFolder,
  IconArrowUpRight,
  IconActivity,
} from "./Icons";

export default function PlaygroundSection() {
  const interactiveModules = [
    {
      title: "Multiplayer Kanban & Workspace",
      category: "Realtime Collaboration",
      description:
        "Full collaborative workspace featuring real-time drag-and-drop boards, multi-user presence cursors, instant chat with typing indicators, and shared scratchpad documents.",
      route: "/playground/kanban",
      badge: "WebSocket Hub",
      accentBorder: "hover:border-sky-500/50",
      icon: <IconLayers className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      actionText: "Open Kanban Workspace",
      features: ["Drag & Drop Cards", "Live Presence List", "Room Chat", "Paper Doc"],
    },
    {
      title: "Collaborative Code Canvas",
      category: "Visual Developer Tool",
      description:
        "Infinite node canvas built on React Flow with embedded multi-language Monaco editors. Write code collaboratively, arrange architectural nodes, and import local codebases.",
      route: "/playground/whiteboard",
      badge: "React Flow + Monaco",
      accentBorder: "hover:border-emerald-500/50",
      icon: <IconCode className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      actionText: "Launch Code Canvas",
      features: ["Infinite Zoom/Pan", "Monaco Syntax", "Live Sync", "Node Palette"],
    },
    {
      title: "RAG Document Intelligence",
      category: "AI & Vector Search",
      description:
        "Interactive document knowledge base. Upload technical specifications and markdown guides, query with natural language, and retrieve AI answers grounded in your documentation.",
      route: "/playground/document",
      badge: "OpenAI + Vector RAG",
      accentBorder: "hover:border-purple-500/50",
      icon: <IconSparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      actionText: "Explore Document RAG",
      features: ["File Vectorization", "Semantic Search", "Context QA", "Markdown View"],
    },
    {
      title: "Project Folder Importer",
      category: "AST & File System",
      description:
        "Import directory trees from your local machine via the File System Access API. Parses folder hierarchies and generates interactive visual node trees.",
      route: "/playground/importer",
      badge: "File System API",
      accentBorder: "hover:border-amber-500/50",
      icon: <IconFolder className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      actionText: "Try Folder Importer",
      features: ["Local File Access", "Recursive Tree AST", "File Preview", "Node Graphs"],
    },
    {
      title: "Multiplayer Card Match Lab",
      category: "Realtime State Machine",
      description:
        "Turn-based multiplayer card room testing synchronized room lobbies, live player presence, server-relayed actions, and deterministic pile resolution.",
      route: "/playground/game",
      badge: "WebSocket Room Engine",
      accentBorder: "hover:border-rose-500/50",
      icon: <IconActivity className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      actionText: "Launch Game Lobby",
      features: ["Lobby Rooms", "Turn Rules", "Live Presence", "Deck Sync"],
    },
  ];

  return (
    <section id="playground" className="py-20 border-t border-[var(--border)] relative bg-[var(--surface)]">
      <div className="portfolio-container">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] uppercase tracking-wider">
              <span>06.</span>
              <span>Interactive Engineering Laboratory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--foreground)]">
              Explore My Playground
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              An interactive environment where I experiment with realtime collaboration, editors,
              AI retrieval, data synchronization, and full-stack systems. Sign in to launch any live workspace module.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-600/30 dark:border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-mono shrink-0 self-start lg:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
            <span>Auth-Protected Live Sandbox</span>
          </div>
        </div>

        {/* Playground Interactive Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interactiveModules.map((item) => (
            <div
              key={item.title}
              className={`group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 ${item.accentBorder} hover:bg-[var(--card-hover)] transition-all flex flex-col justify-between shadow-lg shadow-black/10`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)]">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted)] whitespace-nowrap">
                    {item.badge}
                  </span>
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] mb-1">
                    {item.category}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Features list */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {item.features.map((feat) => (
                    <span
                      key={feat}
                      className="text-xs font-mono text-[var(--muted)] flex items-center gap-1.5"
                    >
                      <span className="text-[var(--accent)]">•</span> {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-5 border-t border-[var(--border)]">
                <Link
                  href={item.route}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-600/10 dark:bg-sky-500/15 border border-sky-600/30 dark:border-sky-500/30 text-sm font-semibold text-sky-700 dark:text-sky-300 hover:bg-gradient-to-r hover:from-sky-600 hover:to-indigo-600 dark:hover:from-sky-500 dark:hover:to-indigo-500 hover:text-white hover:border-transparent transition-all whitespace-nowrap"
                >
                  <span>{item.actionText}</span>
                  <IconArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
