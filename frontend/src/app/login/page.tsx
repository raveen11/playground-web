"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/apiClient";
import { config } from "../../../config";

function getSafeRedirectPath(raw: string | null): string {
  if (raw && raw.startsWith("/") && !raw.startsWith("//")) {
    return raw;
  }
  return "/playground";
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const redirectTo = getSafeRedirectPath(searchParams.get("redirect"));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await api.auth.login({ email, password });
      router.push(redirectTo);
      router.refresh();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Failed to login");
      } else {
        setError("Failed to login");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginWithGoogle = () => {
    window.location.href = `${config.API_URL}/api/auth/google`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] px-4">
      <div className="max-w-md w-full bg-[var(--card)] rounded-2xl shadow-xl overflow-hidden p-8 border border-[var(--border)] transition-all">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <span>←</span>
            <span>Back to Portfolio</span>
          </Link>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-[var(--foreground)]">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Please sign in to access Playground Web
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--foreground)]"
            >
              Email address
            </label>
            <div className="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none block w-full px-3 py-3 border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] rounded-xl shadow-sm placeholder-[var(--muted-dark)] focus:outline-none focus:border-[var(--accent)] transition-colors sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[var(--foreground)]"
            >
              Password
            </label>
            <div className="mt-1">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              className="w-full flex justify-center py-3 px-4 rounded-xl shadow-sm text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>
          </div>
        </form>

        <div className="mt-4">
          <button
            type="button"
            onClick={handleLoginWithGoogle}
            className="w-full flex justify-center py-2.5 px-4 border border-[var(--border)] rounded-xl shadow-sm text-sm font-medium text-[var(--foreground)] bg-[var(--surface)] hover:bg-[var(--card-hover)] transition-colors"
          >
            Login With Google
          </button>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-[var(--muted)]">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-[var(--accent)] hover:underline transition-colors"
            >
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)] text-sm text-[var(--muted)]">
          Loading login...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
