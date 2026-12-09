"use client";

import Link from "next/link";
import { usePlayground } from "@/components/playground/PlaygroundContext";
import {
  IconChat,
  IconDocumentRag,
  IconGitBranch,
  IconKanban,
  IconPaperDoc,
  IconPlus,
  IconPulse,
  IconRepoFolder,
  IconSliders,
  IconSparkleAnalysis,
  IconUsers,
  IconWhiteboard,
} from "@/components/playground/PlaygroundIcons";

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function PlaygroundDashboardPage() {
  const {
    user,
    boards,
    companyUsers,
    activeWorkspaceName,
    repositories,
    settings,
  } = usePlayground();

  const readyRepos = repositories.filter((r) => r.status === "ready");
  const runningRepos = repositories.filter((r) => r.status === "running");
  const attentionRepos = repositories.filter((r) => r.status === "attention");
  const privateRepos = repositories.filter((r) => r.visibility === "private");
  const recentRepos = repositories.slice(0, 4);

  const githubHandle = settings.githubHandle || user.name;
  const teamCount = companyUsers.length > 0 ? companyUsers.length : 1;
  const pendingInvites = companyUsers.filter((u) => u.status === "invited").length;

  const stats = [
    {
      label: "Total repositories",
      value: repositories.length,
      description: "Tracked inside the current workspace.",
      icon: IconRepoFolder,
    },
    {
      label: "Ready analyses",
      value: readyRepos.length,
      description: "Repositories with completed analysis output.",
      icon: IconSparkleAnalysis,
    },
    {
      label: "Running analyses",
      value: runningRepos.length,
      description: "Repositories currently being processed.",
      icon: IconPulse,
    },
    {
      label: "Private repositories",
      value: privateRepos.length,
      description: "Protected repositories synced to this workspace.",
      icon: IconGitBranch,
    },
  ];

  const collaborativeApps = [
    {
      label: "Kanban Board",
      description: "Live columns, tickets & drag-and-drop",
      href: "/playground/kanban",
      icon: IconKanban,
    },
    {
      label: "Team Chat",
      description: "Realtime room chat & live presence",
      href: "/playground/chat",
      icon: IconChat,
    },
    {
      label: "Paper Doc",
      description: "Shared realtime scratchpad & notes",
      href: "/playground/paper",
      icon: IconPaperDoc,
    },
    {
      label: "Document RAG",
      description: "Vector search & cited AI answers",
      href: "/playground/document",
      icon: IconDocumentRag,
    },
    {
      label: "Code Canvas",
      description: "Multiplayer Monaco whiteboard",
      href: "/playground/whiteboard",
      icon: IconWhiteboard,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Workspace Header & Quick Actions */}
      <section className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5 max-w-2xl">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Dashboard
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)]">
            {activeWorkspaceName}
          </h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Keep track of repository health, collaborative boards, and the next actions that matter most.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/playground/submission"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 hover:opacity-95 transition-opacity"
          >
            <IconPlus className="h-3.5 w-3.5" />
            <span>Add Repository</span>
          </Link>
          <Link
            href="/playground/repositories"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
          >
            <IconRepoFolder className="h-3.5 w-3.5 text-[var(--muted)]" />
            <span>View Repositories</span>
          </Link>
          <Link
            href="/playground/settings"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
          >
            <IconSliders className="h-3.5 w-3.5 text-[var(--muted)]" />
            <span>Workspace Settings</span>
          </Link>
        </div>
      </section>

      {/* Workspace Overview Card */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_270px] lg:items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Workspace Overview
            </span>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
                You are tracking {repositories.length}{" "}
                {repositories.length === 1 ? "repository" : "repositories"}
              </h3>
              <p className="max-w-2xl text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                Monitor analysis health, keep your GitHub connection ready, and launch Kanban, Paper, RAG Docs, or Code Canvas from one unified workspace.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[11px] text-[var(--foreground)]">
                <IconRepoFolder className="h-3.5 w-3.5 text-[var(--accent)]" />
                Connected as {githubHandle}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[11px] text-[var(--foreground)]">
                <IconUsers className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                {teamCount} team {teamCount === 1 ? "member" : "members"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[11px] text-[var(--foreground)]">
                <IconKanban className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {boards.length} active {boards.length === 1 ? "board" : "boards"}
                {pendingInvites > 0 ? ` • ${pendingInvites} pending invites` : ""}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="text-3xl font-bold text-[var(--foreground)]">
              {readyRepos.length}
            </div>
            <div className="mt-1 text-sm font-medium text-[var(--foreground)]">
              ready for review
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              {runningRepos.length > 0
                ? `${runningRepos.length} analysis currently running in queue.`
                : "Workspace health looks steady right now."}
            </p>
          </div>
        </div>
      </section>

      {/* KPI Metrics Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] shadow-sm"
            >
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon className="h-4 w-4" />
              </div>
              <div className="mt-4 text-2xl font-bold text-[var(--foreground)]">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                {stat.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                {stat.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Collaborative Suite Quick Launch */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {collaborativeApps.map((app) => {
          const Icon = app.icon;
          return (
            <Link
              key={app.href}
              href={app.href}
              className="group flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-all shadow-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                  {app.label}
                </div>
                <div className="truncate text-xs text-[var(--muted)]">
                  {app.description}
                </div>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Bottom Panels: Recent Repositories & Attention Needed */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Recent Repositories */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Recent Repositories
              </div>
              <h3 className="mt-1 text-base font-semibold text-[var(--foreground)]">
                Latest workspace activity
              </h3>
            </div>
            <Link
              href="/playground/repositories"
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
            >
              View All
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {recentRepos.length > 0 ? (
              recentRepos.map((repo) => (
                <Link
                  key={repo.id}
                  href="/playground/repositories"
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5 hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold text-[var(--foreground)]">
                        {repo.fullName}
                      </span>
                      <span className="rounded-md border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px] text-[var(--muted)]">
                        {repo.visibility}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-[var(--muted)]">
                      <span>{repo.language}</span>
                      <span>•</span>
                      <span>{repo.branch}</span>
                      <span>•</span>
                      <span>{formatRelativeTime(repo.lastAnalyzedAt)}</span>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                      repo.status === "ready"
                        ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : repo.status === "running"
                          ? "border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                          : "border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    {repo.status}
                  </span>
                </Link>
              ))
            ) : (
              <div className="rounded-xl border border-dashed border-[var(--border)] p-6 text-center text-xs text-[var(--muted)]">
                No repositories tracked yet.{" "}
                <Link
                  href="/playground/submission"
                  className="text-[var(--accent)] hover:underline"
                >
                  Submit your first repository
                </Link>
                .
              </div>
            )}
          </div>
        </div>

        {/* Attention Needed & Direct Shortcut */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 flex flex-col justify-between gap-4 shadow-sm">
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Attention Needed
                </div>
                <h3 className="mt-1 text-base font-semibold text-[var(--foreground)]">
                  Priority checks
                </h3>
              </div>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[10px] font-semibold text-[var(--muted)]">
                {attentionRepos.length + runningRepos.length} active
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {runningRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="flex items-center justify-between rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5"
                >
                  <div>
                    <div className="text-xs font-semibold text-amber-800 dark:text-amber-200">
                      Analysis in progress: {repo.fullName}
                    </div>
                    <div className="mt-0.5 text-[11px] text-amber-700/80 dark:text-amber-300/80">
                      Branch `{repo.branch}` • Profile `{repo.profile}`
                    </div>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                </div>
              ))}

              {attentionRepos.map((repo) => (
                <div
                  key={repo.id}
                  className="flex items-center justify-between rounded-xl border border-rose-500/25 bg-rose-500/10 p-3.5"
                >
                  <div>
                    <div className="text-xs font-semibold text-rose-800 dark:text-rose-200">
                      Review required: {repo.fullName}
                    </div>
                    <div className="mt-0.5 text-[11px] text-rose-700/80 dark:text-rose-300/80">
                      {repo.issuesCount} flagged architecture checks
                    </div>
                  </div>
                  <Link
                    href="/playground/repositories"
                    className="text-[11px] font-semibold text-rose-700 dark:text-rose-200 hover:underline"
                  >
                    Inspect
                  </Link>
                </div>
              ))}

              {runningRepos.length === 0 && attentionRepos.length === 0 ? (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 text-xs text-[var(--muted)]">
                  All tracked repositories passed priority checks. No blocking architecture alerts detected.
                </div>
              ) : null}
            </div>
          </div>

          {/* Direct shortcut to Multiplayer Kanban Workspace */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--foreground)]">
                Multiplayer Kanban &amp; Realtime Chat
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--muted)]">
                Open your live PostgreSQL-backed boards, presence, and shared docs.
              </div>
            </div>
            <Link
              href="/playground/kanban"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors"
            >
              <IconKanban className="h-3.5 w-3.5" />
              <span>Open Board</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
