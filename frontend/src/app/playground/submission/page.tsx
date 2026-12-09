"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  usePlayground,
  type AnalysisProfile,
  type RepoVisibility,
} from "@/components/playground/PlaygroundContext";
import {
  IconCheck,
  IconGitBranch,
  IconSubmission,
} from "@/components/playground/PlaygroundIcons";

export default function PlaygroundSubmissionPage() {
  const router = useRouter();
  const {
    repositories,
    addRepository,
    settings,
    activeWorkspaceName,
  } = usePlayground();

  const [urlOrSlug, setUrlOrSlug] = useState("");
  const [branch, setBranch] = useState(settings.defaultBranch || "main");
  const [language, setLanguage] = useState("TypeScript");
  const [visibility, setVisibility] = useState<RepoVisibility>("public");
  const [profile, setProfile] = useState<AnalysisProfile>(
    settings.analysisProfile || "architecture",
  );
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [submittedRepoName, setSubmittedRepoName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!urlOrSlug.trim()) {
      setError("Please enter a GitHub repository URL or owner/repo slug.");
      return;
    }

    const created = addRepository({
      urlOrSlug,
      branch,
      visibility,
      language,
      profile,
      description,
    });

    setSubmittedRepoName(created.fullName);
    setUrlOrSlug("");
    setDescription("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Submission
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Submit Repository for Analysis
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Connect a GitHub repository to{" "}
            <span className="font-medium text-[var(--foreground)]">{activeWorkspaceName}</span> and queue architecture checks.
          </p>
        </div>

        <Link
          href="/playground/repositories"
          className="self-start rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
        >
          View All Repositories
        </Link>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_1fr]">
        {/* Submission Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-5 shadow-sm"
        >
          {error ? (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-700 dark:text-rose-200">
              {error}
            </div>
          ) : null}

          {submittedRepoName ? (
            <div className="flex flex-col gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5 text-xs text-emerald-800 dark:text-emerald-200">
                <IconCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Queued <strong>{submittedRepoName}</strong> for workspace analysis.
                </span>
              </div>
              <button
                type="button"
                onClick={() => router.push("/playground/repositories")}
                className="self-start rounded-lg bg-emerald-500/20 px-3 py-1.5 text-[11px] font-semibold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-500/30"
              >
                Open Repositories →
              </button>
            </div>
          ) : null}

          <div>
            <label
              htmlFor="repo-url-input"
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
            >
              GitHub Repository URL or Slug
            </label>
            <input
              id="repo-url-input"
              type="text"
              value={urlOrSlug}
              onChange={(e) => setUrlOrSlug(e.target.value)}
              placeholder="https://github.com/owner/repository or owner/repository"
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="repo-branch-input"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
              >
                Target Branch
              </label>
              <div className="relative mt-2">
                <IconGitBranch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-dark)]" />
                <input
                  id="repo-branch-input"
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="repo-language-select"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
              >
                Primary Stack
              </label>
              <select
                id="repo-language-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              >
                <option value="TypeScript">TypeScript</option>
                <option value="Next.js">Next.js</option>
                <option value="Node.js">Node.js</option>
                <option value="Python">Python</option>
                <option value="Go">Go</option>
                <option value="Rust">Rust</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Visibility
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["public", "private"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setVisibility(item)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold capitalize transition-colors ${
                      visibility === item
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="repo-profile-select"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
              >
                Analysis Profile
              </label>
              <select
                id="repo-profile-select"
                value={profile}
                onChange={(e) => setProfile(e.target.value as AnalysisProfile)}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              >
                <option value="architecture">Architecture &amp; Health</option>
                <option value="full">Full Codebase Scan</option>
                <option value="quick">Quick Metadata Check</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="repo-desc-input"
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
            >
              Notes / Focus Area (Optional)
            </label>
            <textarea
              id="repo-desc-input"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Summarize what you want analyzed (e.g., WebSocket pipeline, API boundary, test coverage)..."
              className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 hover:opacity-95 transition-opacity"
            >
              <IconSubmission className="h-3.5 w-3.5" />
              <span>Queue Repository Analysis</span>
            </button>
          </div>
        </form>

        {/* Recent Queue Sidebar */}
        <aside className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 space-y-4 self-start shadow-sm">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Submission Queue
            </div>
            <h3 className="mt-1 text-base font-semibold text-[var(--foreground)]">
              Recent Submissions
            </h3>
          </div>

          <div className="space-y-2.5">
            {repositories.slice(0, 5).map((repo) => (
              <div
                key={repo.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3.5 py-3"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-[var(--foreground)]">
                    {repo.fullName}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--muted)]">
                    {repo.branch} • {repo.profile}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                    repo.status === "ready"
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {repo.status}
                </span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
