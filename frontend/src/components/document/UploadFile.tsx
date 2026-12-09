"use client";

import { useState } from "react";
import { API_BASE_URL } from "@/lib/config";

export default function UploadFile({
  onUploaded,
}: {
  onUploaded?: () => void;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [scraping, setScraping] = useState(false);
  const [scrapeUrl, setScrapeUrl] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleUpload() {
    if (!file) {
      setIsError(true);
      setMessage("Please select a .txt or .md file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      setIsError(false);
      setMessage("");

      const response = await fetch(`${API_BASE_URL}/documents`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setMessage("Document uploaded and indexed successfully.");
      setFile(null);
      onUploaded?.();
    } catch (error) {
      setIsError(true);
      setMessage(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleScrape(e: React.FormEvent) {
    e.preventDefault();
    const targetUrl = scrapeUrl.trim();
    if (!targetUrl) return;

    try {
      setScraping(true);
      setIsError(false);
      setMessage("");

      const response = await fetch(`${API_BASE_URL}/scrape`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ url: targetUrl }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || "Failed to scrape URL");
      }

      setMessage("Web page scraped and indexed successfully.");
      setScrapeUrl("");
      onUploaded?.();
    } catch (error) {
      setIsError(true);
      setMessage(
        error instanceof Error ? error.message : "Failed to scrape URL",
      );
    } finally {
      setScraping(false);
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm space-y-5">
      <div className="border-b border-[var(--border-subtle)] pb-3">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
          Knowledge Ingestion
        </div>
        <h2 className="mt-1 text-base font-bold text-[var(--foreground)]">
          Upload Document
        </h2>
        <p className="mt-0.5 text-xs text-[var(--muted)]">
          Add `.txt` or `.md` files to vectorize for RAG retrieval.
        </p>
      </div>

      <div className="space-y-3">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-5 text-center transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--card-hover)]">
          <span className="text-xs font-semibold text-[var(--foreground)]">
            {file ? file.name : "Choose .txt or .md file"}
          </span>
          <span className="mt-1 text-[11px] text-[var(--muted)]">
            {file
              ? `${Math.max(1, Math.round(file.size / 1024))} KB selected`
              : "Click to browse local documentation"}
          </span>
          <input
            type="file"
            accept=".txt,.md"
            onChange={(event) => {
              setFile(event.target.files?.[0] ?? null);
              setMessage("");
            }}
            className="sr-only"
          />
        </label>

        <button
          type="button"
          onClick={handleUpload}
          disabled={!file || uploading}
          className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {uploading ? "Indexing Document..." : "Upload & Vectorize"}
        </button>
      </div>

      <form
        onSubmit={handleScrape}
        className="space-y-2 border-t border-[var(--border-subtle)] pt-4"
      >
        <label
          htmlFor="rag-scrape-url"
          className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]"
        >
          Or Scrape URL into Markdown
        </label>
        <div className="flex gap-2">
          <input
            id="rag-scrape-url"
            type="url"
            value={scrapeUrl}
            onChange={(e) => setScrapeUrl(e.target.value)}
            placeholder="https://example.com/docs"
            className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none focus:border-[var(--accent)]"
          />
          <button
            type="submit"
            disabled={!scrapeUrl.trim() || scraping}
            className="shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)] disabled:opacity-50"
          >
            {scraping ? "Scraping..." : "Ingest"}
          </button>
        </div>
      </form>

      {message ? (
        <p
          className={`rounded-xl border px-3 py-2 text-xs ${
            isError
              ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"
              : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          }`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}