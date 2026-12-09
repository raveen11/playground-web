"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/apiClient";
import Link from "next/link";

export default function InviteAcceptPage({ params }: { params: Promise<{ token: string }> }) {
  const router = useRouter();
  const { token } = use(params);

  const [formData, setFormData] = useState({
    name: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await api.invites.accept(token, formData);
      router.push("/login");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Failed to accept invite");
      } else {
        setError("Failed to accept invite");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] px-4 py-12">
      <div className="max-w-md w-full bg-[var(--card)] rounded-2xl shadow-xl overflow-hidden p-8 border border-[var(--border)] transition-all">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-[var(--foreground)]">
            Accept Invitation
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Set up your profile to join the workspace
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-[var(--foreground)]"
            >
              Full Name (Optional)
            </label>
            <div className="mt-1">
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="appearance-none block w-full px-3 py-3 border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] rounded-xl shadow-sm placeholder-[var(--muted-dark)] focus:outline-none focus:border-[var(--accent)] transition-colors sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[var(--foreground)]"
            >
              Choose a Password
            </label>
            <div className="mt-1">
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={8}
                value={formData.password}
                onChange={handleChange}
                className="appearance-none block w-full px-3 py-3 border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] rounded-xl shadow-sm placeholder-[var(--muted-dark)] focus:outline-none focus:border-[var(--accent)] transition-colors sm:text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="text-rose-700 dark:text-rose-300 text-sm font-medium bg-rose-500/10 p-3 rounded-xl border border-rose-500/30">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 rounded-xl shadow-sm text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 hover:opacity-95 disabled:opacity-50 transition-all"
            >
              {isLoading ? "Accepting..." : "Accept Invite & Join"}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-[var(--muted)]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-[var(--accent)] hover:underline transition-colors"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
