"use client";

import { useEffect, useState } from "react";
import { usePlayground } from "../PlaygroundContext";
import { IconCheck } from "../PlaygroundIcons";
import { SettingsToggleRow } from "./SettingsToggleRow";

export function GitHubConnectionSettings() {
  const { settings, updateSettings } = usePlayground();
  const [githubHandle, setGithubHandle] = useState(settings.githubHandle);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setGithubHandle(settings.githubHandle);
  }, [settings.githubHandle]);

  const handleSaveHandle = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({ githubHandle: githubHandle.trim() || settings.githubHandle });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-5 shadow-sm">
      <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Integrations
          </div>
          <h3 className="mt-1 text-base font-semibold text-[var(--foreground)]">
            GitHub Connection
          </h3>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Manage your connected GitHub identity and repository sync behavior.
          </p>
        </div>

        <span className="self-start rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          Connected
        </span>
      </div>

      <form onSubmit={handleSaveHandle} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label
            htmlFor="settings-github-handle"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
          >
            GitHub Username
          </label>
          <input
            id="settings-github-handle"
            type="text"
            value={githubHandle}
            onChange={(e) => setGithubHandle(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
          />
        </div>
        <div className="flex items-center gap-2.5">
          {saved ? (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <IconCheck className="h-3.5 w-3.5" />
              Updated
            </span>
          ) : null}
          <button
            type="submit"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
          >
            Update Handle
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <SettingsToggleRow
          id="toggle-auto-sync"
          label="Auto-sync on push"
          description="Trigger repository refresh when new commits land on the tracked branch."
          checked={settings.autoSyncOnPush}
          onChange={(checked) => updateSettings({ autoSyncOnPush: checked })}
        />
        <SettingsToggleRow
          id="toggle-private-repos"
          label="Enable private repository syncing"
          description="Allow private repositories to be indexed and reviewed inside this workspace."
          checked={settings.includePrivateRepos}
          onChange={(checked) => updateSettings({ includePrivateRepos: checked })}
        />
      </div>
    </section>
  );
}
