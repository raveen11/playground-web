"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/apiClient";

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    companyName: "",
    companySlug: "",
    name: "",
    email: "",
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
      await api.auth.signup(formData);
      router.push("/playground");
      router.refresh();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Failed to create account");
      } else {
        setError("Failed to create account");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] px-4 py-12">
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
            Create an Account
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Start collaborating with your team today
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Company Name
              </label>
              <input
                name="companyName"
                required
                value={formData.companyName}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] rounded-xl shadow-sm focus:outline-none focus:border-[var(--accent)] sm:text-sm"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Company Slug (workspace URL)
              </label>
              <input
                name="companySlug"
                required
                pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
                title="Lowercase and hyphens only"
                value={formData.companySlug}
                onChange={handleChange}
                placeholder="my-company"
                className="mt-1 block w-full px-3 py-2.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] rounded-xl shadow-sm focus:outline-none focus:border-[var(--accent)] sm:text-sm"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Your Full Name
              </label>
              <input
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] rounded-xl shadow-sm focus:outline-none focus:border-[var(--accent)] sm:text-sm"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Email address
              </label>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] rounded-xl shadow-sm focus:outline-none focus:border-[var(--accent)] sm:text-sm"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-[var(--foreground)]">
                Password
              </label>
              <input
                name="password"
                type="password"
                required
                minLength={8}
                value={formData.password}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] rounded-xl shadow-sm focus:outline-none focus:border-[var(--accent)] sm:text-sm"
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
              {isLoading ? "Creating account..." : "Sign up"}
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
