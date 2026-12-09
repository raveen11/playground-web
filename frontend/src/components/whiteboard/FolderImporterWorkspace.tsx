"use client";

import { useMemo, useState } from "react";
import {
  importFolder,
  type ImportedProject,
  type ProjectFile,
  type ProjectNode,
} from "@/components/whiteboard/folderImporter";

function countStats(nodes: ProjectNode[]): { folders: number; files: number } {
  let folders = 0;
  let files = 0;
  for (const node of nodes) {
    if (node.type === "folder") {
      folders += 1;
      const child = countStats(node.children);
      folders += child.folders;
      files += child.files;
    } else {
      files += 1;
    }
  }
  return { folders, files };
}

function collectFolderIds(nodes: ProjectNode[]): string[] {
  const ids: string[] = [];
  for (const node of nodes) {
    if (node.type === "folder") {
      ids.push(node.id, ...collectFolderIds(node.children));
    }
  }
  return ids;
}

export function FolderImporterWorkspace() {
  const [project, setProject] = useState<ImportedProject | null>(null);
  const [selectedFile, setSelectedFile] = useState<ProjectFile | null>(null);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);

  const stats = useMemo(
    () => (project ? countStats(project.children) : { folders: 0, files: 0 }),
    [project],
  );

  const filteredFiles = useMemo(() => {
    if (!project || !searchQuery.trim()) return [];
    const q = searchQuery.trim().toLowerCase();
    return project.files
      .filter(
        (file) =>
          file.name.toLowerCase().includes(q) ||
          file.path.toLowerCase().includes(q),
      )
      .slice(0, 60);
  }, [project, searchQuery]);

  const toggleFolder = (folderId: string) => {
    setExpandedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  const handleImport = async () => {
    try {
      setError(null);
      setImporting(true);
      const imported = await importFolder();
      if (!imported) return;
      setProject(imported);
      setSelectedFile(imported.files[0] ?? null);
      const topFolders = imported.children
        .filter((n) => n.type === "folder")
        .map((n) => n.id);
      setExpandedNodes(new Set(topFolders));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to import local folder.",
      );
    } finally {
      setImporting(false);
    }
  };

  const expandAll = () => {
    if (!project) return;
    setExpandedNodes(new Set(collectFolderIds(project.children)));
  };

  const collapseAll = () => {
    setExpandedNodes(new Set());
  };

  const renderNode = (node: ProjectNode, depth = 0) => {
    const isFolder = node.type === "folder";
    const isExpanded = expandedNodes.has(node.id);
    const isSelected = !isFolder && selectedFile?.id === node.id;

    return (
      <li key={node.id}>
        <button
          type="button"
          onClick={() => {
            if (isFolder) {
              toggleFolder(node.id);
            } else {
              setSelectedFile(node);
            }
          }}
          style={{ paddingLeft: `${depth * 14 + 10}px` }}
          className={`flex w-full items-center gap-2 rounded-lg py-1.5 pr-2.5 text-left text-xs transition-colors ${
            isSelected
              ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold border border-[var(--accent-border)]"
              : "text-[var(--foreground)] hover:bg-[var(--card-hover)] border border-transparent"
          }`}
        >
          <span className="w-3.5 shrink-0 font-mono text-[10px] text-[var(--muted-dark)]">
            {isFolder ? (isExpanded ? "▾" : "▸") : "•"}
          </span>
          <span
            className={`shrink-0 rounded px-1 py-0.5 font-mono text-[9px] font-bold uppercase ${
              isFolder
                ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                : "bg-[var(--accent-soft)] text-[var(--accent)]"
            }`}
          >
            {isFolder ? "DIR" : "FILE"}
          </span>
          <span className="truncate">{node.name}</span>
        </button>

        {isFolder && isExpanded && node.children.length > 0 ? (
          <ul className="space-y-0.5">
            {node.children.map((child) => renderNode(child, depth + 1))}
          </ul>
        ) : null}
      </li>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner matching Dashboard */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                AST &amp; File System
              </span>
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                File System Access API
              </span>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Project Folder Importer
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
              Parse local repository directory trees directly in the browser (excluding `node_modules` and `.git`) and inspect source files.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project ? (
              <span className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
                {stats.folders} folders · {stats.files} files
              </span>
            ) : null}
            <button
              type="button"
              onClick={handleImport}
              disabled={importing}
              className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-sky-600/20 hover:opacity-95 disabled:opacity-50 transition-opacity"
            >
              {importing ? "Scanning Folder..." : "Import Local Folder"}
            </button>
          </div>
        </div>

        {error ? (
          <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
            {error}
          </div>
        ) : null}
      </section>

      {/* 2-Column Tree & File Inspector */}
      <section className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* Directory Tree */}
        <aside className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm flex flex-col gap-3 min-h-[460px] max-h-[70vh]">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <div className="min-w-0">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-dark)]">
                Directory Tree
              </div>
              <div className="truncate text-sm font-bold text-[var(--foreground)]">
                {project ? project.title : "No project loaded"}
              </div>
            </div>
            {project ? (
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={expandAll}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[10px] font-semibold text-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  Expand
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[10px] font-semibold text-[var(--muted)] hover:text-[var(--foreground)]"
                >
                  Collapse
                </button>
              </div>
            ) : null}
          </div>

          {project ? (
            <>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter files by path..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)]"
              />

              <div className="flex-1 overflow-y-auto pr-1">
                {searchQuery.trim() ? (
                  <ul className="space-y-1">
                    {filteredFiles.length > 0 ? (
                      filteredFiles.map((file) => (
                        <li key={file.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedFile(file)}
                            className={`w-full rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                              selectedFile?.id === file.id
                                ? "border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                                : "border border-transparent text-[var(--foreground)] hover:bg-[var(--card-hover)]"
                            }`}
                          >
                            <div className="truncate font-medium">{file.name}</div>
                            <div className="truncate font-mono text-[10px] text-[var(--muted)]">
                              {file.path}
                            </div>
                          </button>
                        </li>
                      ))
                    ) : (
                      <li className="p-4 text-center text-xs text-[var(--muted)]">
                        No files match &quot;{searchQuery}&quot;.
                      </li>
                    )}
                  </ul>
                ) : (
                  <ul className="space-y-0.5">
                    {project.children.map((child) => renderNode(child, 0))}
                  </ul>
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-center space-y-3">
              <p className="text-xs leading-relaxed text-[var(--muted)]">
                Select any local project folder to recursively parse its AST directory structure and inspect files.
              </p>
              <button
                type="button"
                onClick={handleImport}
                className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors"
              >
                Choose Folder
              </button>
            </div>
          )}
        </aside>

        {/* File / AST Inspector */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm flex flex-col min-h-[460px] max-h-[70vh]">
          {selectedFile ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3 mb-4">
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-[var(--foreground)]">
                    {selectedFile.name}
                  </div>
                  <div className="truncate font-mono text-xs text-[var(--muted)]">
                    {selectedFile.path}
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]">
                  {selectedFile.content.split("\n").length} lines ·{" "}
                  {selectedFile.content.length} chars
                </span>
              </div>

              <pre className="flex-1 overflow-auto rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--code-fg)]">
                <code>{selectedFile.content}</code>
              </pre>
            </>
          ) : (
            <div className="m-auto max-w-sm text-center space-y-2">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                File Inspector
              </div>
              <h3 className="text-base font-bold text-[var(--foreground)]">
                No file selected
              </h3>
              <p className="text-xs leading-relaxed text-[var(--muted)]">
                Import a local folder on the left and click any file node to inspect its contents and line count.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

