"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  usePlayground,
  type RepoStatus,
  type RepositoryItem,
} from "@/components/playground/PlaygroundContext";
import { RepositoryInspector } from "@/components/playground/RepositoryInspector";
import {
  IconExternal,
  IconGitBranch,
  IconPlus,
  IconPulse,
  IconRepoFolder,
  IconSearch,
} from "@/components/playground/PlaygroundIcons";

type FilterTab = "all" | RepoStatus | "private";

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  default_branch: string;
  private: boolean;
  updated_at: string;
}

const DEFAULT_GITHUB_USERNAME = "raveen11";

async function fetchGitHubRepos(
  username: string,
  signal?: AbortSignal,
): Promise<GitHubRepo[]> {
  const cleanUser = username.trim();
  if (!cleanUser) return [];

  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=12`,
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
      signal,
    },
  );

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(`GitHub user "${cleanUser}" was not found.`);
    }
    if (res.status === 403) {
      throw new Error("GitHub API rate limit exceeded. Please try again later.");
    }
    throw new Error(`GitHub API error: ${res.status}`);
  }

  return (await res.json()) as GitHubRepo[];
}

export default function PlaygroundRepositoriesPage() {
  const {
    repositories,
    activeWorkspaceName,
    addRepository,
    rerunAnalysis,
    removeRepository,
  } = usePlayground();

  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const [selectedRepo, setSelectedRepo] = useState<RepositoryItem | null>(null);
  const inspectorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (selectedRepo) {
      inspectorRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedRepo]);

  const [githubUsernameInput, setGithubUsernameInput] = useState(
    DEFAULT_GITHUB_USERNAME,
  );
  const [activeGithubUsername, setActiveGithubUsername] = useState(
    DEFAULT_GITHUB_USERNAME,
  );
  const [githubRepos, setGithubRepos] = useState<GitHubRepo[]>([]);
  const [githubLoading, setGithubLoading] = useState(true);
  const [githubError, setGithubError] = useState<string | null>(null);

  const loadGithubRepos = useCallback(
    async (username: string, signal?: AbortSignal) => {
      setGithubLoading(true);
      setGithubError(null);
      try {
        const data = await fetchGitHubRepos(username, signal);
        if (!signal?.aborted) {
          setGithubRepos(data);
        }
      } catch (err: unknown) {
        if (signal?.aborted) return;
        setGithubRepos([]);
        setGithubError(
          err instanceof Error
            ? err.message
            : "Failed to fetch GitHub repositories.",
        );
      } finally {
        if (!signal?.aborted) {
          setGithubLoading(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    loadGithubRepos(activeGithubUsername, controller.signal);
    return () => controller.abort();
  }, [activeGithubUsername, loadGithubRepos]);

  const handleGithubLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = githubUsernameInput.trim();
    if (!trimmed) return;
    if (trimmed === activeGithubUsername) {
      loadGithubRepos(trimmed);
    } else {
      setActiveGithubUsername(trimmed);
    }
  };

  const trackedFullNames = useMemo(
    () => new Set(repositories.map((r) => r.fullName.toLowerCase())),
    [repositories],
  );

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
    <div className="space-y-8">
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
            Manage synced repositories and import public GitHub repos into{" "}
            <span className="font-medium text-[var(--foreground)]">
              {activeWorkspaceName}
            </span>
            .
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

      {/* Tracked Repository List */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filteredRepos.length > 0 ? (
          filteredRepos.map((repo) => (
            <div
              key={repo.id}
              className={`rounded-2xl border bg-[var(--card)] p-5 flex flex-col justify-between gap-4 transition-colors shadow-sm ${
                selectedRepo?.id === repo.id
                  ? "border-[var(--accent)] ring-1 ring-[var(--accent-border)]"
                  : "border-[var(--border)] hover:border-[var(--accent-border)]"
              }`}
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
                    <strong className="text-[var(--foreground)]">
                      {repo.healthScore}%
                    </strong>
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
        <div ref={inspectorRef}>
          <RepositoryInspector
            repo={selectedRepo}
            onClose={() => setSelectedRepo(null)}
          />
        </div>
      ) : null}

      {/* Live GitHub Repositories */}
      <section className="space-y-4 border-t border-[var(--border)] pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              GitHub Integration
            </div>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-[var(--foreground)]">
              GitHub Repositories ({activeGithubUsername})
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
              Fetched live from the GitHub REST API. Track any repository to add it to your workspace.
            </p>
          </div>

          <form
            onSubmit={handleGithubLookup}
            className="flex items-center gap-2 self-start sm:self-auto"
          >
            <input
              type="text"
              value={githubUsernameInput}
              onChange={(e) => setGithubUsernameInput(e.target.value)}
              placeholder="GitHub username"
              aria-label="GitHub username"
              className="w-44 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)]"
            />
            <button
              type="submit"
              disabled={githubLoading || !githubUsernameInput.trim()}
              className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              {githubLoading ? "Loading..." : "Fetch Repos"}
            </button>
          </form>
        </div>

        {githubError ? (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-700 dark:text-rose-300">
            {githubError}
          </div>
        ) : githubLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-40 animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5"
              />
            ))}
          </div>
        ) : githubRepos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] p-8 text-center text-xs text-[var(--muted)]">
            No public repositories found for{" "}
            <strong className="text-[var(--foreground)]">
              {activeGithubUsername}
            </strong>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {githubRepos.map((ghRepo) => {
              const isTracked = trackedFullNames.has(
                ghRepo.full_name.toLowerCase(),
              );
              return (
                <div
                  key={ghRepo.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 flex flex-col justify-between gap-4 hover:border-[var(--accent-border)] transition-colors shadow-sm"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="truncate text-sm font-semibold text-[var(--foreground)]">
                        {ghRepo.name}
                      </h4>
                      <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[10px] font-mono text-[var(--muted)]">
                        ★ {ghRepo.stargazers_count}
                      </span>
                    </div>

                    <p className="line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                      {ghRepo.description || "No description provided on GitHub."}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted)]">
                      <span className="inline-flex items-center gap-1">
                        <IconGitBranch className="h-3 w-3" />
                        {ghRepo.default_branch}
                      </span>
                      {ghRepo.language ? (
                        <>
                          <span>•</span>
                          <span>{ghRepo.language}</span>
                        </>
                      ) : null}
                      <span>•</span>
                      <span>
                        Updated{" "}
                        {new Date(ghRepo.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
                    <button
                      type="button"
                      disabled={isTracked}
                      onClick={() =>
                        addRepository({
                          urlOrSlug: ghRepo.html_url,
                          branch: ghRepo.default_branch || "main",
                          visibility: ghRepo.private ? "private" : "public",
                          description: ghRepo.description ?? undefined,
                          language: ghRepo.language ?? "TypeScript",
                        })
                      }
                      className={`flex-1 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        isTracked
                          ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 cursor-default"
                          : "border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                      }`}
                    >
                      {isTracked ? "Tracked ✓" : "Track in Workspace"}
                    </button>

                    <a
                      href={ghRepo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[11px] font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)]"
                    >
                      <span>GitHub</span>
                      <IconExternal className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
