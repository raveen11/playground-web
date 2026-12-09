"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { WebSocketClient } from "@/websocket";

export default function PaperDoc({
  ws,
  userId,
  boardId,
  expanded = false,
}: {
  ws: WebSocketClient;
  userId: string;
  boardId: string;
  expanded?: boolean;
}) {
  const storageKey = `typedData:${boardId}`;
  const [text, setText] = useState("");
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    const saved =
      localStorage.getItem(storageKey) ?? localStorage.getItem("typedData");
    setText(saved ?? "");

    return ws.on("data:paper", (msg) => {
      if (msg.userId === userId) return;
      const incoming = msg.paperData ?? "";
      setText(incoming);
      localStorage.setItem(storageKey, incoming);
      localStorage.setItem("typedData", incoming);
    });
  }, [ws, userId, storageKey]);

  const onChange = (value: string) => {
    setText(value);
    localStorage.setItem(storageKey, value);
    localStorage.setItem("typedData", value);

    if (!ws.isConnected) return;
    ws.send({
      type: "data:paper",
      boardId,
      userId,
      paperData: value,
    });
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-bold text-[var(--foreground)]">
              Shared Paper Doc
            </h2>
            <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              Realtime Sync
            </span>
          </div>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Collaborative Markdown scratchpad — syncs over the same WebSocket room connection.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]">
            {wordCount} {wordCount === 1 ? "word" : "words"} · {text.length} chars
          </span>
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface)] p-0.5">
            <button
              type="button"
              onClick={() => setPreviewMode(false)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                !previewMode
                  ? "bg-[var(--card)] text-[var(--foreground)] shadow-xs"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              Write
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode(true)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                previewMode
                  ? "bg-[var(--card)] text-[var(--foreground)] shadow-xs"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              Preview
            </button>
          </div>
        </div>
      </div>

      {previewMode ? (
        <div
          className={`w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm text-[var(--foreground)] overflow-y-auto ${
            expanded ? "min-h-[420px]" : "min-h-[180px]"
          }`}
        >
          {text.trim() ? (
            <div className="space-y-3 leading-relaxed">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown>
            </div>
          ) : (
            <p className="text-xs text-[var(--muted-dark)]">
              Nothing to preview yet. Switch to Write to start drafting notes.
            </p>
          )}
        </div>
      ) : (
        <textarea
          value={text}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-mono text-xs sm:text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)] ${
            expanded ? "min-h-[420px]" : "min-h-[180px]"
          }`}
          placeholder="Start typing collaborative meeting notes, architecture specs, or Markdown..."
        />
      )}
    </div>
  );
}
