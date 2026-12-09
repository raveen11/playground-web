"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { CompanyUser } from "@/lib/apiClient";
import { WS_URL } from "@/lib/config";

const CodeCanvas = dynamic(
  () => import("./CodeCanvas").then((module) => module.CodeCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-[calc(100vh-6rem)] place-items-center rounded-2xl border border-[var(--border)] bg-[var(--card)] text-sm text-[var(--muted)]">
        Loading collaborative canvas…
      </div>
    ),
  },
);

const DEFAULT_DOCUMENT_ID = "default-canvas";
const PRESET_CANVASES = [
  "default-canvas",
  "architecture-review",
  "live-pair-session",
];

export function WhiteboardWorkspace({ authUser }: { authUser: CompanyUser }) {
  const [userName, setUserName] = useState(authUser.name);
  const [userNameInput, setUserNameInput] = useState(authUser.name);
  const [documentId, setDocumentId] = useState(DEFAULT_DOCUMENT_ID);
  const [isJoined, setIsJoined] = useState(false);

  const wsUrl = WS_URL;

  const handleJoin = (e?: React.FormEvent) => {
    e?.preventDefault();
    const name = userNameInput.trim();
    const canvas = documentId.trim();
    if (!name || !canvas) return;

    setUserName(name);
    setDocumentId(canvas);
    setIsJoined(true);
  };

  if (!isJoined) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 py-2">
        {/* Header Card matching Dashboard */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Visual Developer Tool
            </span>
            <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              React Flow + Monaco
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Collaborative Code Canvas
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Drop multi-language Monaco editors onto an infinite spatial whiteboard and edit together in real time.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_1fr]">
          {/* Room Join Form */}
          <form
            onSubmit={handleJoin}
            className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-5 shadow-sm"
          >
            <div>
              <label
                htmlFor="user-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
              >
                Display Name
              </label>
              <input
                id="user-name"
                type="text"
                value={userNameInput}
                onChange={(event) => setUserNameInput(event.target.value)}
                placeholder="Enter your name"
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="canvas-id"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"
              >
                Canvas Room ID
              </label>
              <input
                id="canvas-id"
                type="text"
                value={documentId}
                onChange={(event) => setDocumentId(event.target.value)}
                className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {PRESET_CANVASES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDocumentId(preset)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      documentId === preset
                        ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Everyone joining the same Canvas Room ID edits the same live whiteboard.
              </p>
            </div>

            <button
              type="submit"
              disabled={!userNameInput.trim() || !documentId.trim()}
              className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Launch Code Canvas
            </button>
          </form>

          {/* Guide Card */}
          <aside className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-4 shadow-sm self-start">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Quick Guide
            </div>
            <h3 className="text-base font-bold text-[var(--foreground)]">
              How collaboration works
            </h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--muted)]">
              <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                Drag any language block from the left palette onto the canvas to spawn a live Monaco editor.
              </li>
              <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                Open the same Canvas Room ID in another tab or browser to see real-time edits, moves, and resizes.
              </li>
              <li className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3">
                Run JavaScript or TypeScript blocks inline using the docked terminal output drawer.
              </li>
            </ul>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <CodeCanvas
      documentId={documentId}
      userId={authUser.id}
      userName={userName}
      wsUrl={wsUrl}
      onLeave={() => setIsJoined(false)}
    />
  );
}

