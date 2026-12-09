"use client";

import { useTheme, type AppTheme } from "@/components/ThemeProvider";
import { IconCheck, IconMoon, IconSun } from "../PlaygroundIcons";

const THEME_OPTIONS: {
  id: AppTheme;
  title: string;
  description: string;
  previewBg: string;
  previewCard: string;
  previewAccent: string;
  previewText: string;
}[] = [
  {
    id: "light",
    title: "Light Theme (Default)",
    description:
      "Clean daylight workspace matching the portfolio's crisp slate-and-sky palette.",
    previewBg: "bg-[#f8fafc] border-[#cbd5e1]",
    previewCard: "bg-white border-[#e2e8f0]",
    previewAccent: "bg-[#0369a1]",
    previewText: "text-[#0f172a]",
  },
  {
    id: "dark",
    title: "Dark Theme",
    description:
      "Low-glare midnight surface matching the portfolio's deep navy-and-cyan palette.",
    previewBg: "bg-[#070b14] border-slate-700/70",
    previewCard: "bg-[#11192c] border-slate-700/60",
    previewAccent: "bg-[#38bdf8]",
    previewText: "text-[#f8fafc]",
  },
];

export function ThemeAppearanceSettings() {
  const { theme, setTheme } = useTheme();

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-5 shadow-sm">
      <div className="border-b border-[var(--border-subtle)] pb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            Appearance
          </div>
          <h3 className="mt-1 text-base font-semibold text-[var(--foreground)]">
            Theme &amp; Interface Mode
          </h3>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Shared across your Portfolio, Playground workspace, and all collaborative modules.
          </p>
        </div>

        <span className="self-start rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
          Active: {theme === "light" ? "Light" : "Dark"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {THEME_OPTIONS.map((opt) => {
          const active = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTheme(opt.id)}
              aria-pressed={active}
              className={`group text-left rounded-2xl border p-4 transition-all ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] ring-2 ring-[var(--accent)]/20"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)]"
              }`}
            >
              {/* Mini UI Preview */}
              <div
                className={`mb-3.5 rounded-xl border p-3 ${opt.previewBg}`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  </div>
                  <span className={`h-2 w-10 rounded-full ${opt.previewAccent}`} />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className={`col-span-1 h-9 rounded-lg border p-1.5 ${opt.previewCard}`}>
                    <div className={`h-1.5 w-8 rounded-full opacity-70 ${opt.previewAccent}`} />
                    <div className="mt-1.5 h-1.5 w-6 rounded-full bg-slate-400/40" />
                  </div>
                  <div className={`col-span-2 h-9 rounded-lg border p-1.5 ${opt.previewCard}`}>
                    <div className={`h-1.5 w-14 rounded-full ${opt.previewAccent}`} />
                    <div className="mt-1.5 h-1.5 w-20 rounded-full bg-slate-400/40" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {opt.id === "light" ? (
                    <IconSun className="h-4 w-4 text-amber-500" />
                  ) : (
                    <IconMoon className="h-4 w-4 text-[var(--accent)]" />
                  )}
                  <span className="text-sm font-semibold text-[var(--foreground)]">
                    {opt.title}
                  </span>
                </div>

                {active ? (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] text-white">
                    <IconCheck className="h-3 w-3" />
                  </span>
                ) : null}
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                {opt.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

