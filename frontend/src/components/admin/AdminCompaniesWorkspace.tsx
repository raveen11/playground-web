"use client";

import { useState } from "react";
import { api } from "@/lib/apiClient";

export function AdminCompaniesWorkspace() {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    adminEmail: "",
    adminName: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      await api.admin.createCompany(formData);
      setSuccess(`Company ${formData.name} created successfully!`);
      setFormData({ name: "", slug: "", adminEmail: "", adminName: "" });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message || "Failed to create company"
          : "Failed to create company",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-sm">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
          Super Admin
        </div>
        <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Manage Multi-Tenant Companies
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
          Provision isolated company workspaces with an initial Company Admin account.
        </p>
      </section>

      <section className="max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
        <div className="border-b border-[var(--border-subtle)] pb-4">
          <h3 className="text-base font-bold text-[var(--foreground)]">
            Create a New Company
          </h3>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Add a new organization workspace to the platform.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Company Name
              </label>
              <input
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="mt-1.5 block w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Company Slug
              </label>
              <input
                name="slug"
                required
                pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
                title="Lowercase and hyphens only"
                value={formData.slug}
                onChange={handleChange}
                className="mt-1.5 block w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Initial Admin Name
              </label>
              <input
                name="adminName"
                required
                value={formData.adminName}
                onChange={handleChange}
                className="mt-1.5 block w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                Initial Admin Email
              </label>
              <input
                name="adminEmail"
                type="email"
                required
                value={formData.adminEmail}
                onChange={handleChange}
                className="mt-1.5 block w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          {error ? (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          ) : null}
          {success ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-300">
              {success}
            </div>
          ) : null}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:opacity-95 disabled:opacity-50"
            >
              {isLoading ? "Creating..." : "Create Company"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

