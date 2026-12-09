"use client";

import { useEffect, useState } from "react";
import { api, type CompanyUser } from "@/lib/apiClient";

export function CompanyUsersWorkspace() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    sendInvite: true,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [companyUsers, setCompanyUsers] = useState<CompanyUser[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await api.company.listUsers();
        setCompanyUsers(users);
      } catch {
        // Silently fail if unauthenticated or unauthorized
      }
    };
    fetchUsers();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData((prev) => ({ ...prev, [e.target.name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.sendInvite && !formData.password) {
      setError("Password is required when not sending an invite.");
      return;
    }

    setIsLoading(true);
    try {
      await api.company.createUser({
        name: formData.name,
        email: formData.email,
        password: formData.sendInvite ? undefined : formData.password,
        sendInvite: formData.sendInvite,
      });
      const updatedUsers = await api.company.listUsers();
      setCompanyUsers(updatedUsers);
      setSuccess(`User ${formData.email} added successfully!`);
      setFormData({ name: "", email: "", password: "", sendInvite: true });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message || "Failed to add user" : "Failed to add user");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptInvite = async (id: string) => {
    setError("");
    setSuccess("");
    setIsLoading(true);
    try {
      await api.company.acceptInvite(id);
      const updatedUsers = await api.company.listUsers();
      setCompanyUsers(updatedUsers);
      setSuccess(`Invite accepted for user ${id}.`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message || "Failed to accept invite" : "Failed to accept invite");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
              Access &amp; RBAC
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Team Members &amp; Invitations
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--muted)]">
              Invite collaborators to your company workspace and manage active roles.
            </p>
          </div>
          <span className="self-start rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--foreground)]">
            {companyUsers.length} {companyUsers.length === 1 ? "Member" : "Members"}
          </span>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* Invite Form */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm self-start">
          <div className="border-b border-[var(--border-subtle)] pb-4">
            <h3 className="text-base font-bold text-[var(--foreground)]">
              Invite a Team Member
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Add a new user to your company&apos;s collaborative workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Full Name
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
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1.5 block w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            <label className="flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] p-3.5 cursor-pointer">
              <input
                name="sendInvite"
                type="checkbox"
                checked={formData.sendInvite}
                onChange={handleChange}
                className="mt-0.5 h-4 w-4 rounded border-[var(--border)] text-[var(--accent)]"
              />
              <div className="text-xs">
                <div className="font-semibold text-[var(--foreground)]">
                  Send Invite Email
                </div>
                <p className="mt-0.5 text-[var(--muted)]">
                  Send an invite link to accept access. Disable to set an initial password manually.
                </p>
              </div>
            </label>

            {!formData.sendInvite ? (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Initial Password
                </label>
                <input
                  name="password"
                  type="password"
                  required={!formData.sendInvite}
                  minLength={8}
                  value={formData.password}
                  onChange={handleChange}
                  className="mt-1.5 block w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--accent)]"
                />
              </div>
            ) : null}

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

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={isLoading}
                className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 dark:from-sky-500 dark:to-indigo-500 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:opacity-95 disabled:opacity-50"
              >
                {isLoading
                  ? "Processing..."
                  : formData.sendInvite
                    ? "Send Invite"
                    : "Create User"}
              </button>
            </div>
          </form>
        </section>

        {/* Directory List */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm space-y-4">
          <div className="border-b border-[var(--border-subtle)] pb-4">
            <h3 className="text-base font-bold text-[var(--foreground)]">
              Workspace Directory
            </h3>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Active and invited accounts scoped to your company tenant.
            </p>
          </div>

          <div className="space-y-2.5">
            {companyUsers.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-center text-xs text-[var(--muted)]">
                No team members found yet.
              </div>
            ) : (
              companyUsers.map((member) => (
                <div
                  key={member.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-indigo-600 text-xs font-bold text-white">
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                        {member.name}
                      </p>
                      <p className="truncate text-xs text-[var(--muted)]">
                        {member.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {member.status === "invited" ? (
                      <button
                        type="button"
                        onClick={() => handleAcceptInvite(member.id)}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-700"
                      >
                        Accept Invite
                      </button>
                    ) : null}
                    <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--accent)]">
                      {member.status}
                    </span>
                    <span className="rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--muted)]">
                      {member.role}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

