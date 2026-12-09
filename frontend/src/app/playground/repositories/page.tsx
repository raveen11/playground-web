"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  usePlayground,
  type RepoStatus,
  type RepositoryItem,
} from "@/components/playground/PlaygroundContext";
import {
  IconClose,
  IconExternal,
  IconGitBranch,
  IconPlus,
  IconPulse,
  IconRepoFolder,
  IconSearch,
} from "@/components/playground/PlaygroundIcons";

type FilterTab = "all" | RepoStatus | "private";

export default function PlaygroundRepositoriesPage() {
  const {
    repositories,
    activeWorkspaceName,
    rerunAnalysis,
    removeRepository,
  } = usePlayground();

  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [selectedRepo, setSelectedRepo] = useState<RepositoryItem | null>(null);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repositories.filter((repo) => {
      if (activeFilter === "private" && repo.visibility !== "private") {
        return false;
      }
      if (
        (activeFilter === "ready" ||
          activeFilter === "running" ||
          activeFilter === "attention") &&
        repo.status !== activeFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        repo.fullName.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q)
      );
    });
  }, [activeFilter, query, repositories]);

  const filterTabs: { id: FilterTab; label: string; count: number }[] = [
    { id: "all", label: "All", count: repositories.length },
    {
      id: "ready",
      label: "Ready",
      count: repositories.filter((r) => r.status === "ready").length,
    },
    {
      id: "running",
      label: "Running",
      count: repositories.filter((r) => r.status === "running").length,
    },
    {
      id: "private",
      label: "Private",
      count: repositories.filter((r) => r.visibility === "private").length,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Repositories
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Tracked Repositories
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Manage synced repositories and analysis status inside{" "}
            <span className="font-medium text-[var(--foreground)]">{activeWorkspaceName}</span>.
          </p>
        </div>

        <Link
          href="/playground/submission"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 hover:opacity-95 transition-opacity"
        >
          <IconPlus className="h-3.5 w-3.5" />
          <span>Add Repository</span>
        </Link>
      </section>

      {/* Search & Filters */}
      <section className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 sm:flex-row sm:items-center sm:justify-between shadow-sm">
        <div className="relative flex-1 max-w-md">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-dark)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by repository name, language, or summary..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {filterTabs.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                <span>{tab.label}</span>
                <span className="rounded-md bg-[var(--card)] px-1.5 py-0.5 text-[10px]">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Repository List */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filteredRepos.length > 0 ? (
          filteredRepos.map((repo) => (
            <div
              key={repo.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-border)] transition-colors shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <IconRepoFolder className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-[var(--foreground)]">
                        {repo.fullName}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--muted)]">
                        <span className="inline-flex items-center gap-1">
                          <IconGitBranch className="h-3 w-3" />
                          {repo.branch}
                        </span>
                        <span>•</span>
                        <span>{repo.language}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[10px] font-medium capitalize text-[var(--muted)]">
                      {repo.visibility}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        repo.status === "ready"
                          ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : repo.status === "running"
                            ? "border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                            : "border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      {repo.status}
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--muted)]">
                  {repo.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
                <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
                  <span>
                    Health:{" "}
                    <strong className="text-[var(--foreground)]">{repo.healthScore}%</strong>
                  </span>
                  <span>•</span>
                  <span className="capitalize">Profile: {repo.profile}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRepo(repo)}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[11px] font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
                  >
                    Inspect
                  </button>
                  <button
                    type="button"
                    disabled={repo.status === "running"}
                    onClick={() => rerunAnalysis(repo.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-[11px] font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white disabled:opacity-50 transition-colors"
                  >
                    <IconPulse className="h-3 w-3" />
                    <span>{repo.status === "running" ? "Running..." : "Re-run"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedRepo?.id === repo.id) {
                        setSelectedRepo(null);
                      }
                      removeRepository(repo.id);
                    }}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[11px] text-rose-600 dark:text-rose-400 hover:border-rose-500/30 hover:bg-rose-500/10 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="lg:col-span-2 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] p-10 text-center space-y-3">
            <div className="text-sm font-semibold text-[var(--foreground)]">
              No matching repositories found
            </div>
            <p className="text-xs text-[var(--muted)]">
              Adjust your search filter or submit a new repository to track in this workspace.
            </p>
            <div className="pt-1">
              <Link
                href="/playground/submission"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
              >
                <IconPlus className="h-3.5 w-3.5" />
                <span>Submit Repository</span>
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Repository Inspection Drawer / Panel */}
      {selectedRepo ? (
        <section className="rounded-2xl border border-[var(--accent-border)] bg-[var(--card)] p-6 space-y-4 shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Repository Inspector
              </div>
              <h3 className="mt-1 text-lg font-bold text-[var(--foreground)]">
                {selectedRepo.fullName}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSelectedRepo(null)}
              aria-label="Close inspector"
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--muted)] hover:text-[var(--foreground)]"
            >
              <IconClose className="h-4 w-4" />
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            {selectedRepo.description}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
              <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                Branch
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                {selectedRepo.branch}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
              <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                Health Score
              </div>
              <div className="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                {selectedRepo.healthScore}%
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
              <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                Visibility
              </div>
              <div className="mt-1 text-sm font-semibold capitalize text-[var(--foreground)]">
                {selectedRepo.visibility}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
              <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                Profile
              </div>
              <div className="mt-1 text-sm font-semibold capitalize text-[var(--foreground)]">
                {selectedRepo.profile}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={selectedRepo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)]"
            >
              <span>Open Repository URL</span>
              <IconExternal className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/playground/whiteboard"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors"
            >
              <span>Open in Code Canvas</span>
            </Link>
          </div>
        </section>
      ) : null}
    </div>
  );
}
