"use client";

import { useEffect, useState } from "react";
import { api, type SocialMediaData } from "@/lib/apiClient";

export default function SocialMediaPanel() {
  const [items, setItems] = useState<SocialMediaData[]>([]);
  const [loading, setLoading] = useState(false);
  const [platform, setPlatform] = useState("Twitter / X");
  const [username, setUsername] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSocialMedia = async () => {
    try {
      setLoading(true);
      const data = await api.socialMedia.list();
      setItems(data);
    } catch {
      // Ignored if unauthenticated or network error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSocialMedia();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!platform.trim()) return;

    try {
      setError(null);
      const created = await api.socialMedia.create({
        platform: platform.trim(),
        username: username.trim() || undefined,
        profileUrl: profileUrl.trim() || undefined,
        accessToken: accessToken.trim() || undefined,
      });
      setItems((prev) => [...prev, created]);
      setUsername("");
      setProfileUrl("");
      setAccessToken("");
      setIsOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add social media");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.socialMedia.delete(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Company Social Media
          </h2>
          <p className="text-xs text-[var(--muted)]">
            Connected brand profiles in PostgreSQL
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-95"
        >
          {isOpen ? "Cancel" : "+ Add"}
        </button>
      </div>

      {error ? (
        <div className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      {isOpen ? (
        <form
          onSubmit={handleAdd}
          className="mt-4 space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4"
        >
          <div>
            <label className="block text-xs font-medium text-[var(--muted)]">
              Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs text-[var(--foreground)] outline-none"
            >
              <option value="Twitter / X">Twitter / X</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="GitHub">GitHub</option>
              <option value="YouTube">YouTube</option>
              <option value="Facebook">Facebook</option>
              <option value="Instagram">Instagram</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--muted)]">
              Username / Handle
            </label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="@company"
              className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--muted)]">
              Profile URL
            </label>
            <input
              value={profileUrl}
              onChange={(e) => setProfileUrl(e.target.value)}
              placeholder="https://x.com/company"
              className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--muted)]">
              Access Token (Stored safely, not exposed on GET)
            </label>
            <input
              type="password"
              value={accessToken}
              onChange={(e) => setAccessToken(e.target.value)}
              placeholder="Optional API token"
              className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-dark)] outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 py-2 text-xs font-semibold text-white transition hover:opacity-95"
          >
            Save to PostgreSQL
          </button>
        </form>
      ) : null}

      <div className="mt-4 space-y-2">
        {loading ? (
          <p className="text-xs text-[var(--muted-dark)]">Loading accounts...</p>
        ) : items.length === 0 ? (
          <p className="text-xs text-[var(--muted-dark)]">
            No social media accounts connected.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-3 py-2.5 text-xs text-[var(--foreground)]"
            >
              <div className="min-w-0 truncate">
                <span className="font-semibold text-[var(--foreground)]">
                  {item.platform}
                </span>
                {item.username ? (
                  <span className="ml-1 text-[var(--muted)]">
                    ({item.username})
                  </span>
                ) : null}
                {item.profileUrl ? (
                  <a
                    href={item.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-2 text-[var(--accent)] hover:underline"
                  >
                    view
                  </a>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="text-[var(--muted-dark)] transition hover:text-rose-500 ml-2"
                title="Delete"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
