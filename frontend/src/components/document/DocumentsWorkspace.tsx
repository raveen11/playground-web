"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import UploadFile from "@/components/document/UploadFile";
import ChatPage from "@/components/document/ChatPage";
import { API_BASE_URL } from "@/lib/config";

export type IndexedDocument = {
  id: number;
  name: string;
  fileType: string;
  fileData?: unknown;
  createdAt: string;
  content: string;
};

export function DocumentsWorkspace() {
  const [documents, setDocuments] = useState<IndexedDocument[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDocuments = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/documents`, {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch documents");
      }

      const data = await response.json();
      setDocuments(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
  }, [fetchDocuments]);

  return (
    <div className="space-y-6">
      {/* Header Banner matching Dashboard */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                AI &amp; Vector Search
              </span>
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                pgvector + OpenAI
              </span>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
              RAG Document Intelligence
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
              Upload technical specifications or scrape web docs, vectorize chunks, and ask grounded AI questions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--foreground)]">
              {documents.length} Indexed
            </span>
            <Link
              href="/playground/kanban"
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)] hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)] transition-colors"
            >
              Open Kanban Board →
            </Link>
          </div>
        </div>
      </section>

      {/* Collaborative 2-Column Dashboard Layout */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6 min-w-0">
          <ChatPage documents={documents} />

          {/* Indexed Documents Accordion */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div>
                <h3 className="text-base font-bold text-[var(--foreground)]">
                  Indexed Knowledge Base
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  Expand any document to inspect its stored Markdown content.
                </p>
              </div>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--muted)]">
                {documents.length}
              </span>
            </div>

            {loading ? (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--muted)]">
                Loading indexed documents...
              </div>
            ) : documents.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--muted)]">
                No documents uploaded yet. Upload a `.txt` or `.md` file from the right panel to begin.
              </div>
            ) : (
              <div className="space-y-3">
                {documents.map((doc) => (
                  <details
                    key={doc.id}
                    className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between p-4 font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors">
                      <div className="min-w-0 pr-3">
                        <div className="truncate text-sm font-semibold text-[var(--foreground)]">
                          {doc.name}
                        </div>
                        <p className="mt-0.5 font-mono text-[11px] font-normal text-[var(--muted)]">
                          {new Date(doc.createdAt).toLocaleString()}
                        </p>
                      </div>

                      <span className="shrink-0 text-xs text-[var(--muted)] transition-transform group-open:rotate-180">
                        ▼
                      </span>
                    </summary>

                    <div className="border-t border-[var(--border)] bg-[var(--card)] p-4 text-xs sm:text-sm leading-relaxed text-[var(--foreground)] overflow-x-auto">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {doc.content}
                      </ReactMarkdown>
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Upload & Ingestion */}
        <aside className="space-y-6">
          <UploadFile onUploaded={fetchDocuments} />
        </aside>
      </section>
    </div>
  );
}

