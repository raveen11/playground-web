"use client";

import { useEffect, useState } from "react";
import { usePlayground } from "../PlaygroundContext";
import { IconCheck } from "../PlaygroundIcons";

export function WorkspaceProfileSettings() {
  const { settings, updateSettings } = usePlayground();

  const [workspaceName, setWorkspaceName] = useState(settings.workspaceName);
  const [defaultBranch, setDefaultBranch] = useState(settings.defaultBranch);
  const [workspaceDescription, setWorkspaceDescription] = useState(
    settings.workspaceDescription,
  );
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setWorkspaceName(settings.workspaceName);
    setDefaultBranch(settings.defaultBranch);
    setWorkspaceDescription(settings.workspaceDescription);
  }, [
    settings.defaultBranch,
    settings.workspaceDescription,
    settings.workspaceName,
  ]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      workspaceName: workspaceName.trim() || settings.workspaceName,
      defaultBranch: defaultBranch.trim() || "main",
      workspaceDescription: workspaceDescription.trim(),
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-5 shadow-sm"
    >
      <div className="border-b border-[var(--border-subtle)] pb-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
          General
        </div>
        <h3 className="mt-1 text-base font-semibold text-[var(--foreground)]">
          Workspace Profile
        </h3>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Configure your workspace display name, default target branch, and overview summary.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="settings-workspace-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
          >
            Workspace Name
          </label>
          <input
            id="settings-workspace-name"
            type="text"
            value={workspaceName}
            onChange={(e) => setWorkspaceName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div>
          <label
            htmlFor="settings-default-branch"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
          >
            Default Branch
          </label>
          <input
            id="settings-default-branch"
            type="text"
            value={defaultBranch}
            onChange={(e) => setDefaultBranch(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="settings-workspace-description"
          className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
        >
          Workspace Summary
        </label>
        <textarea
          id="settings-workspace-description"
          rows={2}
          value={workspaceDescription}
          onChange={(e) => setWorkspaceDescription(e.target.value)}
          className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
        />
      </div>

      <div className="flex items-center justify-end gap-3">
        {saved ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            <IconCheck className="h-3.5 w-3.5" />
            Saved
          </span>
        ) : null}
        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
        >
          Save Workspace
        </button>
      </div>
    </form>
  );
}
