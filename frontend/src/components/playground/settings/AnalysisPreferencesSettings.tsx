"use client";

import { usePlayground, type AnalysisProfile } from "../PlaygroundContext";
import { SettingsToggleRow } from "./SettingsToggleRow";

export function AnalysisPreferencesSettings() {
  const { settings, updateSettings } = usePlayground();

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-5 shadow-sm">
      <div className="border-b border-[var(--border-subtle)] pb-4">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
          Analysis &amp; Alerts
        </div>
        <h3 className="mt-1 text-base font-semibold text-[var(--foreground)]">
          Analysis Preferences &amp; Notifications
        </h3>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Choose the default inspection profile and how workspace notifications are delivered.
        </p>
      </div>

      <div>
        <label
          htmlFor="settings-analysis-profile"
          className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
        >
          Default Analysis Profile
        </label>
        <select
          id="settings-analysis-profile"
          value={settings.analysisProfile}
          onChange={(e) =>
            updateSettings({
              analysisProfile: e.target.value as AnalysisProfile,
            })
          }
          className="mt-2 w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
        >
          <option value="architecture">Architecture &amp; Health</option>
          <option value="full">Full Codebase Scan</option>
          <option value="quick">Quick Metadata Check</option>
        </select>
      </div>

      <div className="space-y-3">
        <SettingsToggleRow
          id="toggle-notify-ready"
          label="Notify when analysis is ready"
          description="Highlight completed repository analyses in the dashboard overview."
          checked={settings.notifyOnReady}
          onChange={(checked) => updateSettings({ notifyOnReady: checked })}
        />
        <SettingsToggleRow
          id="toggle-notify-attention"
          label="Flag priority checks"
          description="Surface repositories with architecture warnings in Attention Needed."
          checked={settings.notifyOnAttention}
          onChange={(checked) => updateSettings({ notifyOnAttention: checked })}
        />
        <SettingsToggleRow
          id="toggle-weekly-digest"
          label="Weekly workspace digest"
          description="Receive a weekly summary of repository health and team activity."
          checked={settings.weeklyDigest}
          onChange={(checked) => updateSettings({ weeklyDigest: checked })}
        />
      </div>
    </section>
  );
}
