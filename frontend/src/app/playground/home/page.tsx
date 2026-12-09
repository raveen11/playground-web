"use client";

import Link from "next/link";
import { usePlayground } from "@/components/playground/PlaygroundContext";
import {
  IconBuilding,
  IconChat,
  IconDashboardGrid,
  IconDocumentRag,
  IconExternal,
  IconFolderTree,
  IconGamepad,
  IconKanban,
  IconPaperDoc,
  IconRepoFolder,
  IconSettings,
  IconSubmission,
  IconUsers,
  IconWhiteboard,
} from "@/components/playground/PlaygroundIcons";

const WORKSPACE_ROUTES = [
  {
    title: "Dashboard Overview",
    description:
      "Monitor tracked repository counts, analysis readiness, and workspace health metrics.",
    href: "/playground",
    badge: "Overview",
    icon: IconDashboardGrid,
  },
  {
    title: "Repositories Directory",
    description:
      "Browse, search, filter, and inspect repositories synced to your active workspace.",
    href: "/playground/repositories",
    badge: "Tracked",
    icon: IconRepoFolder,
  },
  {
    title: "New Repository Submission",
    description:
      "Submit a GitHub repository URL or slug and queue an architecture analysis run.",
    href: "/playground/submission",
    badge: "Workflow",
    icon: IconSubmission,
  },
  {
    title: "Workspace & Theme Settings",
    description:
      "Configure light/dark theme, workspace identity, GitHub preferences, and alerts.",
    href: "/playground/settings",
    badge: "Preferences",
    icon: IconSettings,
  },
];

const COLLABORATIVE_MODULES = [
  {
    title: "Multiplayer Kanban Board",
    description:
      "Collaborate in real time with drag-and-drop cards, columns, and PostgreSQL persistence.",
    href: "/playground/kanban",
    badge: "WebSockets",
    icon: IconKanban,
  },
  {
    title: "Realtime Team Chat",
    description:
      "Room-scoped team messaging with live participant presence, typing indicators, and history.",
    href: "/playground/chat",
    badge: "Live Chat",
    icon: IconChat,
  },
  {
    title: "Collaborative Paper Doc",
    description:
      "Shared realtime scratchpad document synchronized across room participants.",
    href: "/playground/paper",
    badge: "Live Sync",
    icon: IconPaperDoc,
  },
  {
    title: "RAG Document Intelligence",
    description:
      "Upload technical documents, vectorize passages, and query with cited AI answers.",
    href: "/playground/document",
    badge: "Vector Search",
    icon: IconDocumentRag,
  },
  {
    title: "Collaborative Code Canvas",
    description:
      "Infinite React Flow whiteboard with embedded multi-language Monaco editors.",
    href: "/playground/whiteboard",
    badge: "React Flow + Monaco",
    icon: IconWhiteboard,
  },
  {
    title: "Project Folder Importer",
    description:
      "Import local directory trees via the File System Access API and inspect file ASTs.",
    href: "/playground/importer",
    badge: "File System API",
    icon: IconFolderTree,
  },
  {
    title: "Multiplayer Card Match Lab",
    description:
      "Turn-based multiplayer card room testing synchronized lobbies and live turn rules.",
    href: "/playground/game",
    badge: "Room Engine",
    icon: IconGamepad,
  },
];

export default function PlaygroundHomePage() {
  const { user, activeWorkspaceName, repositories, boards } = usePlayground();

  const adminRoutes = [
    ...(user.role === "company_admin" || user.role === "super_admin"
      ? [
          {
            title: "Team Members & Invites",
            description: "Invite company users, manage roles, and accept pending invitations.",
            href: "/playground/team",
            badge: "RBAC",
            icon: IconUsers,
          },
        ]
      : []),
    ...(user.role === "super_admin"
      ? [
          {
            title: "Company Management",
            description: "Provision multi-tenant company workspaces and initial admins.",
            href: "/playground/companies",
            badge: "Super Admin",
            icon: IconBuilding,
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Playground Home
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
              Welcome back, {user.name}
            </h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              You are inside{" "}
              <span className="font-semibold text-[var(--foreground)]">
                {activeWorkspaceName}
              </span>
              . Tracking {repositories.length}{" "}
              {repositories.length === 1 ? "repository" : "repositories"} across{" "}
              {boards.length} {boards.length === 1 ? "board" : "boards"}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/playground"
              className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 hover:opacity-95 transition-opacity"
            >
              Go to Dashboard
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
            >
              <span>Back to Portfolio</span>
              <IconExternal className="h-3.5 w-3.5 text-[var(--muted)]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Collaborative & Engineering Labs */}
      <section className="space-y-3">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-dark)]">
          Collaborative &amp; Engineering Labs
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {COLLABORATIVE_MODULES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition-all hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Workspace Routes */}
      <section className="space-y-3">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted-dark)]">
          Workspace Management
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[...WORKSPACE_ROUTES, ...adminRoutes].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition-all hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
