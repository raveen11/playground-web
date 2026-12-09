"use client";

import { useState } from "react";
import { ThemeAppearanceSettings } from "@/components/playground/settings/ThemeAppearanceSettings";
import { WorkspaceProfileSettings } from "@/components/playground/settings/WorkspaceProfileSettings";
import { GitHubConnectionSettings } from "@/components/playground/settings/GitHubConnectionSettings";
import { AnalysisPreferencesSettings } from "@/components/playground/settings/AnalysisPreferencesSettings";
import { DangerZoneSettings } from "@/components/playground/settings/DangerZoneSettings";

type SettingsTab =
  | "all"
  | "appearance"
  | "workspace"
  | "github"
  | "analysis"
  | "account";

const TABS: { id: SettingsTab; label: string }[] = [
  { id: "all", label: "All Settings" },
  { id: "appearance", label: "Appearance" },
  { id: "workspace", label: "Workspace" },
  { id: "github", label: "GitHub" },
  { id: "analysis", label: "Analysis & Alerts" },
  { id: "account", label: "Account" },
];

export default function PlaygroundSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("all");

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Settings
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Workspace &amp; Theme Settings
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Configure theme appearance, workspace preferences, GitHub sync, and account controls.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--card)] p-1 shadow-xs">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                    : "border border-transparent text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="space-y-5">
        {activeTab === "all" || activeTab === "appearance" ? (
          <ThemeAppearanceSettings />
        ) : null}
        {activeTab === "all" || activeTab === "workspace" ? (
          <WorkspaceProfileSettings />
        ) : null}
        {activeTab === "all" || activeTab === "github" ? (
          <GitHubConnectionSettings />
        ) : null}
        {activeTab === "all" || activeTab === "analysis" ? (
          <AnalysisPreferencesSettings />
        ) : null}
        {activeTab === "all" || activeTab === "account" ? (
          <DangerZoneSettings />
        ) : null}
      </div>
    </div>
  );
}
