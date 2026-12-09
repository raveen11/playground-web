"use client";

import { useState } from "react";
import Link from "next/link";
import { usePlayground } from "../PlaygroundContext";
import { IconCheck, IconLogout } from "../PlaygroundIcons";

export function DangerZoneSettings() {
  const { user, resetWorkspaceData, onLogout } = usePlayground();
  const [resetConfirmed, setResetConfirmed] = useState(false);

  const handleReset = () => {
    resetWorkspaceData();
    setResetConfirmed(true);
    window.setTimeout(() => setResetConfirmed(false), 2500);
  };

  return (
    <section className="rounded-2xl border border-rose-500/30 bg-[var(--card)] p-6 space-y-4 shadow-sm">
      <div className="border-b border-[var(--border-subtle)] pb-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-600 dark:text-rose-400">
          Account &amp; Maintenance
        </div>
        <h3 className="mt-1 text-base font-semibold text-[var(--foreground)]">
          Session &amp; Workspace Reset
        </h3>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Signed in as <span className="font-medium text-[var(--foreground)]">{user.email}</span> ({user.role.replace(/_/g, " ")}).
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-xs font-semibold text-[var(--foreground)]">
            Reset local workspace state
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--muted)]">
            Restores the default seeded repositories and basic settings in your browser.
          </div>
        </div>
        <div className="flex items-center gap-2">
          {resetConfirmed ? (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <IconCheck className="h-3.5 w-3.5" />
              Reset complete
            </span>
          ) : null}
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
          >
            Reset Defaults
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {(user.role === "company_admin" || user.role === "super_admin") ? (
          <Link
            href="/playground/team"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
          >
            Manage Team Members →
          </Link>
        ) : (
          <span className="text-[11px] text-[var(--muted-dark)]">
            Theme preferences are saved automatically in your browser.
          </span>
        )}

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 transition-colors"
        >
          <IconLogout className="h-3.5 w-3.5" />
          <span>Sign out</span>
        </button>
      </div>
    </section>
  );
}
