"use client";

/**
 * Node Palette
 * Drag source for the React Flow canvas. Each entry starts an HTML5 drag
 * carrying a language id, which the canvas turns into a code editor node at
 * the drop position.
 */

import { CODE_LANGUAGE_OPTIONS, CODE_NODE_DRAG_TYPE } from "./codeLanguages";

export function NodePalette() {
  return (
    <aside className="flex w-52 sm:w-56 shrink-0 flex-col gap-3 border-r border-[var(--border)] bg-[var(--card)] p-4">
      <div>
        <h2 className="text-sm font-semibold text-[var(--foreground)]">
          Code blocks
        </h2>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
          Drag onto the canvas to add a shared editor.
        </p>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto">
        {CODE_LANGUAGE_OPTIONS.map((option) => (
          <div
            key={option.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData(CODE_NODE_DRAG_TYPE, option.id);
              event.dataTransfer.effectAllowed = "move";
            }}
            className="flex cursor-grab items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 transition hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] active:cursor-grabbing"
          >
            <span className="grid h-7 w-9 place-items-center rounded-lg bg-gradient-to-br from-sky-600 to-indigo-600 text-[10px] font-bold text-white">
              {option.badge}
            </span>
            <span className="text-xs sm:text-sm font-medium text-[var(--foreground)]">
              {option.label}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
