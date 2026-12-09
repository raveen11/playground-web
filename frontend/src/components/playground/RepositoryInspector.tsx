"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { RepositoryItem } from "./PlaygroundContext";
import {
  IconClose,
  IconExternal,
  IconGitBranch,
  IconPulse,
} from "./PlaygroundIcons";

type InspectorTab = "overview" | "commits" | "pulls" | "branches" | "issues";
type PrFilter = "all" | "open" | "merged" | "closed";

interface GitHubRepoDetails {
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  subscribers_count?: number;
  watchers_count: number;
  default_branch: string;
  pushed_at: string;
  updated_at: string;
  created_at: string;
  size: number;
  topics?: string[];
  license?: { spdx_id: string | null; name: string } | null;
}

interface GitHubCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: {
      name: string;
      date: string;
    } | null;
  };
  author: {
    login: string;
  } | null;
}

interface GitHubPullRequest {
  id: number;
  number: number;
  title: string;
  state: "open" | "closed";
  merged_at: string | null;
  html_url: string;
  created_at: string;
  updated_at: string;
  draft?: boolean;
  user: {
    login: string;
  } | null;
  head: { ref: string };
  base: { ref: string };
}

interface GitHubBranch {
  name: string;
  protected: boolean;
  commit: {
    sha: string;
  };
}

interface GitHubIssue {
  id: number;
  number: number;
  title: string;
  state: "open" | "closed";
  html_url: string;
  comments: number;
  created_at: string;
  pull_request?: unknown;
  user: {
    login: string;
  } | null;
  labels: Array<{
    id?: number;
    name?: string;
    color?: string;
  }>;
}

interface RepoInspectionCache {
  details?: GitHubRepoDetails;
  languages?: Record<string, number>;
  commits?: GitHubCommit[];
  pulls?: GitHubPullRequest[];
  branches?: GitHubBranch[];
  issues?: GitHubIssue[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Python: "#3572a5",
  Go: "#00add8",
  Rust: "#dea584",
  Java: "#b07219",
  Shell: "#89e051",
};

function parseGitHubSlug(repo: RepositoryItem): { owner: string; name: string } {
  try {
    const url = new URL(repo.url);
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts.length >= 2) {
      return {
        owner: parts[0],
        name: parts[1].replace(/\.git$/i, ""),
      };
    }
  } catch {
    // Fall back to repo fields
  }

  const slugParts = repo.fullName.split("/").filter(Boolean);
  if (slugParts.length >= 2) {
    return { owner: slugParts[0], name: slugParts[1] };
  }

  return { owner: repo.owner, name: repo.name };
}

function formatDate(iso?: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
}

async function fetchGitHubJson<T>(
  path: string,
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
    },
    signal,
  });

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(
        "Repository not found on public GitHub (it may be private or a local workspace placeholder).",
      );
    }
    if (res.status === 403) {
      throw new Error(
        "GitHub API rate limit exceeded. Please try again shortly.",
      );
    }
    throw new Error(`GitHub API error (${res.status})`);
  }

  return (await res.json()) as T;
}

export function RepositoryInspector({
  repo,
  onClose,
}: {
  repo: RepositoryItem;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState<InspectorTab>("overview");
  const [prFilter, setPrFilter] = useState<PrFilter>("all");
  const [cacheBySlug, setCacheBySlug] = useState<
    Record<string, RepoInspectionCache>
  >({});
  const [loadingTab, setLoadingTab] = useState<InspectorTab | null>(null);
  const [errorByKey, setErrorByKey] = useState<Record<string, string>>({});

  const slug = useMemo(() => parseGitHubSlug(repo), [repo]);
  const repoKey = `${slug.owner}/${slug.name}`;
  const currentCache = cacheBySlug[repoKey] ?? {};
  const errorKey = `${repoKey}:${activeTab}`;
  const currentError = errorByKey[errorKey];

  const loadTabData = useCallback(
    async (
      tab: InspectorTab,
      forceRefresh = false,
      signal?: AbortSignal,
    ) => {
      const existing = cacheBySlug[repoKey];
      const alreadyLoaded =
        !forceRefresh &&
        existing &&
        ((tab === "overview" && existing.details !== undefined) ||
          (tab === "commits" && existing.commits !== undefined) ||
          (tab === "pulls" && existing.pulls !== undefined) ||
          (tab === "branches" && existing.branches !== undefined) ||
          (tab === "issues" && existing.issues !== undefined));

      if (alreadyLoaded) return;

      setLoadingTab(tab);
      setErrorByKey((prev) => {
        const next = { ...prev };
        delete next[`${repoKey}:${tab}`];
        return next;
      });

      const basePath = `/repos/${encodeURIComponent(slug.owner)}/${encodeURIComponent(slug.name)}`;

      try {
        if (tab === "overview") {
          const [details, languages] = await Promise.all([
            fetchGitHubJson<GitHubRepoDetails>(basePath, signal),
            fetchGitHubJson<Record<string, number>>(
              `${basePath}/languages`,
              signal,
            ).catch(() => ({})),
          ]);
          if (signal?.aborted) return;
          setCacheBySlug((prev) => ({
            ...prev,
            [repoKey]: { ...prev[repoKey], details, languages },
          }));
        } else if (tab === "commits") {
          const commits = await fetchGitHubJson<GitHubCommit[]>(
            `${basePath}/commits?per_page=15`,
            signal,
          );
          if (signal?.aborted) return;
          setCacheBySlug((prev) => ({
            ...prev,
            [repoKey]: { ...prev[repoKey], commits },
          }));
        } else if (tab === "pulls") {
          const pulls = await fetchGitHubJson<GitHubPullRequest[]>(
            `${basePath}/pulls?state=all&per_page=15`,
            signal,
          );
          if (signal?.aborted) return;
          setCacheBySlug((prev) => ({
            ...prev,
            [repoKey]: { ...prev[repoKey], pulls },
          }));
        } else if (tab === "branches") {
          const branches = await fetchGitHubJson<GitHubBranch[]>(
            `${basePath}/branches?per_page=20`,
            signal,
          );
          if (signal?.aborted) return;
          setCacheBySlug((prev) => ({
            ...prev,
            [repoKey]: { ...prev[repoKey], branches },
          }));
        } else if (tab === "issues") {
          const rawIssues = await fetchGitHubJson<GitHubIssue[]>(
            `${basePath}/issues?state=all&per_page=20`,
            signal,
          );
          if (signal?.aborted) return;
          const issues = rawIssues.filter((item) => !item.pull_request);
          setCacheBySlug((prev) => ({
            ...prev,
            [repoKey]: { ...prev[repoKey], issues },
          }));
        }
      } catch (err: unknown) {
        if (signal?.aborted) return;
        const message =
          err instanceof Error
            ? err.message
            : "Failed to load repository details.";
        setErrorByKey((prev) => ({
          ...prev,
          [`${repoKey}:${tab}`]: message,
        }));
      } finally {
        if (!signal?.aborted) {
          setLoadingTab((prev) => (prev === tab ? null : prev));
        }
      }
    },
    [cacheBySlug, repoKey, slug.name, slug.owner],
  );

  useEffect(() => {
    setPrFilter("all");
  }, [repoKey]);

  useEffect(() => {
    const controller = new AbortController();
    loadTabData(activeTab, false, controller.signal);
    return () => controller.abort();
  }, [activeTab, loadTabData, repoKey]);

  const languageBreakdown = useMemo(() => {
    const entries = Object.entries(currentCache.languages ?? {});
    const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
    if (total === 0) return [];
    return entries.map(([name, bytes]) => ({
      name,
      percent: Math.max(1, Math.round((bytes / total) * 1000) / 10),
      color: LANGUAGE_COLORS[name] ?? "#38bdf8",
    }));
  }, [currentCache.languages]);

  const filteredPulls = useMemo(() => {
    const list = currentCache.pulls ?? [];
    if (prFilter === "all") return list;
    if (prFilter === "merged") return list.filter((p) => Boolean(p.merged_at));
    if (prFilter === "open") return list.filter((p) => p.state === "open");
    return list.filter((p) => p.state === "closed" && !p.merged_at);
  }, [currentCache.pulls, prFilter]);

  const tabs: { id: InspectorTab; label: string; count?: number }[] = [
    { id: "overview", label: "Overview" },
    { id: "commits", label: "Commits", count: currentCache.commits?.length },
    {
      id: "pulls",
      label: "Pull Requests",
      count: currentCache.pulls?.length,
    },
    { id: "branches", label: "Branches", count: currentCache.branches?.length },
    { id: "issues", label: "Issues", count: currentCache.issues?.length },
  ];

  const isLoadingCurrent = loadingTab === activeTab;

  return (
    <section className="rounded-2xl border border-[var(--accent-border)] bg-[var(--card)] p-6 space-y-5 shadow-lg">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Repository Inspector
          </div>
          <h3 className="mt-1 text-lg sm:text-xl font-bold text-[var(--foreground)]">
            {currentCache.details?.full_name ?? repo.fullName}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
            {currentCache.details?.description ?? repo.description}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={isLoadingCurrent}
            onClick={() => loadTabData(activeTab, true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] disabled:opacity-50 transition-colors"
          >
            <IconPulse className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{isLoadingCurrent ? "Refreshing..." : "Refresh"}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <IconClose className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] pb-3">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 text-white shadow-sm"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--card-hover)]"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined ? (
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-mono ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[var(--card)] text-[var(--muted)]"
                  }`}
                >
                  {tab.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      {currentError ? (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="text-xs text-amber-800 dark:text-amber-200">
            {currentError}
          </div>
          <button
            type="button"
            onClick={() => loadTabData(activeTab, true)}
            className="self-start sm:self-auto rounded-lg border border-amber-500/40 bg-[var(--card)] px-3 py-1.5 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)]"
          >
            Retry
          </button>
        </div>
      ) : isLoadingCurrent ? (
        <div className="space-y-2.5">
          {[1, 2, 3].map((row) => (
            <div
              key={row}
              className="h-14 animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)]"
            />
          ))}
        </div>
      ) : null}

      {/* Overview Tab */}
      {activeTab === "overview" && !isLoadingCurrent ? (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                Default Branch
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                {currentCache.details?.default_branch ?? repo.branch}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                Health Score
              </div>
              <div className="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                {repo.healthScore}%
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                Stars / Forks
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                {currentCache.details
                  ? `★ ${currentCache.details.stargazers_count} • ⑂ ${currentCache.details.forks_count}`
                  : "—"}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
              <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                Last Push
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                {formatDate(currentCache.details?.pushed_at)}
              </div>
            </div>
          </div>

          {currentCache.details ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
                <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                  Open Issues
                </div>
                <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  {currentCache.details.open_issues_count}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
                <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                  Repo Size
                </div>
                <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  {Math.max(1, Math.round(currentCache.details.size / 1024))} MB
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
                <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                  License
                </div>
                <div className="mt-1 truncate text-sm font-semibold text-[var(--foreground)]">
                  {currentCache.details.license?.spdx_id ?? "None"}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5">
                <div className="text-[10px] uppercase tracking-wider text-[var(--muted-dark)]">
                  Created
                </div>
                <div className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  {formatDate(currentCache.details.created_at)}
                </div>
              </div>
            </div>
          ) : null}

          {languageBreakdown.length > 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 space-y-3">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--muted-dark)]">
                Languages
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--card)]">
                {languageBreakdown.map((lang) => (
                  <div
                    key={lang.name}
                    style={{
                      width: `${lang.percent}%`,
                      backgroundColor: lang.color,
                    }}
                    title={`${lang.name}: ${lang.percent}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                {languageBreakdown.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 text-[var(--foreground)]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span className="font-medium">{lang.name}</span>
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {lang.percent}%
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {currentCache.details?.topics?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {currentCache.details.topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--accent)]"
                >
                  #{topic}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Commits Tab */}
      {activeTab === "commits" && !isLoadingCurrent && !currentError ? (
        <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
          {(currentCache.commits ?? []).length === 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--muted)]">
              No commits found for this repository.
            </div>
          ) : (
            (currentCache.commits ?? []).map((commit) => {
              const lines = commit.commit.message.split("\n");
              const title = lines[0] ?? "Commit";
              const authorName =
                commit.author?.login ?? commit.commit.author?.name ?? "Unknown";
              return (
                <div
                  key={commit.sha}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5 hover:border-[var(--accent-border)] transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="truncate text-sm font-semibold text-[var(--foreground)]">
                      {title}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted)]">
                      <span className="font-medium text-[var(--foreground)]">
                        {authorName}
                      </span>
                      <span>•</span>
                      <span>{formatDate(commit.commit.author?.date)}</span>
                    </div>
                  </div>
                  <a
                    href={commit.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 font-mono text-xs text-[var(--accent)] hover:border-[var(--accent-border)]"
                  >
                    <span>{commit.sha.slice(0, 7)}</span>
                    <IconExternal className="h-3 w-3" />
                  </a>
                </div>
              );
            })
          )}
        </div>
      ) : null}

      {/* Pull Requests Tab */}
      {activeTab === "pulls" && !isLoadingCurrent && !currentError ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(["all", "open", "merged", "closed"] as PrFilter[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setPrFilter(f)}
                className={`rounded-lg px-3 py-1 text-xs font-medium capitalize transition-colors ${
                  prFilter === f
                    ? "border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {filteredPulls.length === 0 ? (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--muted)]">
                No {prFilter === "all" ? "" : `${prFilter} `}pull requests found.
              </div>
            ) : (
              filteredPulls.map((pr) => {
                const isMerged = Boolean(pr.merged_at);
                const badgeClass = isMerged
                  ? "border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300"
                  : pr.state === "open"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300";
                const statusLabel = isMerged
                  ? "merged"
                  : pr.draft
                    ? "draft"
                    : pr.state;

                return (
                  <div
                    key={pr.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5 hover:border-[var(--accent-border)] transition-colors"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${badgeClass}`}
                        >
                          {statusLabel}
                        </span>
                        <span className="font-mono text-xs text-[var(--muted)]">
                          #{pr.number}
                        </span>
                        <span className="truncate text-sm font-semibold text-[var(--foreground)]">
                          {pr.title}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted)]">
                        <span>{pr.user?.login ?? "unknown"}</span>
                        <span>•</span>
                        <span className="font-mono text-[10px]">
                          {pr.head.ref} → {pr.base.ref}
                        </span>
                        <span>•</span>
                        <span>Updated {formatDate(pr.updated_at)}</span>
                      </div>
                    </div>

                    <a
                      href={pr.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 self-start sm:self-auto shrink-0 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent-border)]"
                    >
                      <span>View PR</span>
                      <IconExternal className="h-3 w-3" />
                    </a>
                  </div>
                );
              })
            )}
          </div>
        </div>
      ) : null}

      {/* Branches Tab */}
      {activeTab === "branches" && !isLoadingCurrent && !currentError ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 max-h-[380px] overflow-y-auto pr-1">
          {(currentCache.branches ?? []).length === 0 ? (
            <div className="sm:col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--muted)]">
              No branches found.
            </div>
          ) : (
            (currentCache.branches ?? []).map((branch) => {
              const isDefault =
                branch.name ===
                (currentCache.details?.default_branch ?? repo.branch);
              return (
                <div
                  key={branch.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <IconGitBranch className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="truncate text-xs sm:text-sm font-semibold text-[var(--foreground)]">
                      {branch.name}
                    </span>
                    {isDefault ? (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                        Default
                      </span>
                    ) : null}
                    {branch.protected ? (
                      <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                        Protected
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono text-[11px] text-[var(--muted)] shrink-0">
                    {branch.commit.sha.slice(0, 7)}
                  </span>
                </div>
              );
            })
          )}
        </div>
      ) : null}

      {/* Issues Tab */}
      {activeTab === "issues" && !isLoadingCurrent && !currentError ? (
        <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-1">
          {(currentCache.issues ?? []).length === 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--muted)]">
              No issues found for this repository.
            </div>
          ) : (
            (currentCache.issues ?? []).map((issue) => (
              <div
                key={issue.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        issue.state === "open"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300"
                      }`}
                    >
                      {issue.state}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      #{issue.number}
                    </span>
                    <span className="truncate text-sm font-semibold text-[var(--foreground)]">
                      {issue.title}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted)]">
                    <span>{issue.user?.login ?? "unknown"}</span>
                    <span>•</span>
                    <span>{issue.comments} comments</span>
                    <span>•</span>
                    <span>{formatDate(issue.created_at)}</span>
                    {issue.labels.map((label) =>
                      label.name ? (
                        <span
                          key={label.id ?? label.name}
                          className="rounded-md border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px]"
                        >
                          {label.name}
                        </span>
                      ) : null,
                    )}
                  </div>
                </div>

                <a
                  href={issue.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 self-start sm:self-auto shrink-0 rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent-border)]"
                >
                  <span>View Issue</span>
                  <IconExternal className="h-3 w-3" />
                </a>
              </div>
            ))
          )}
        </div>
      ) : null}

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
        <a
          href={currentCache.details?.html_url ?? repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)]"
        >
          <span>Open on GitHub</span>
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
  );
}
