"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { api, type CompanyUser } from "@/lib/apiClient";

type AuthGuardProps = {
  allowedRoles?: string[];
  children: React.ReactNode | ((user: CompanyUser) => React.ReactNode);
};

/**
 * Client-side authentication and role guard for protected routes.
 * Verifies the active session via `/api/auth/me` (attempting a token refresh
 * once if needed) and redirects unauthenticated users to `/login`.
 */
export function AuthGuard({ allowedRoles, children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<CompanyUser | null>(null);
  const [status, setStatus] = useState<"loading" | "authorized" | "forbidden">(
    "loading",
  );
  const allowedRolesKey = allowedRoles?.join(",") ?? "";

  useEffect(() => {
    let cancelled = false;

    async function verifySession() {
      let verifiedUser: CompanyUser | null = null;

      try {
        const res = await api.auth.me();
        verifiedUser = res.user;
      } catch {
        try {
          const refreshed = await api.auth.refresh();
          verifiedUser = refreshed.user;
        } catch {
          verifiedUser = null;
        }
      }

      if (cancelled) return;

      if (!verifiedUser) {
        const redirectParam =
          pathname && pathname !== "/"
            ? `?redirect=${encodeURIComponent(pathname)}`
            : "";
        router.replace(`/login${redirectParam}`);
        return;
      }

      setUser(verifiedUser);

      const requiredRoles = allowedRolesKey ? allowedRolesKey.split(",") : null;
      if (requiredRoles && !requiredRoles.includes(verifiedUser.role)) {
        setStatus("forbidden");
        return;
      }

      setStatus("authorized");
    }

    verifySession();

    return () => {
      cancelled = true;
    };
  }, [allowedRolesKey, pathname, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] text-sm text-[var(--muted)]">
        Verifying session...
      </div>
    );
  }

  if (status === "forbidden") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)] px-4">
        <div className="max-w-md w-full rounded-2xl border border-[var(--border)] bg-[var(--card)] p-8 text-center shadow-lg space-y-4">
          <div className="inline-flex px-3 py-1 rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold">
            403 • Unauthorized
          </div>
          <h1 className="text-xl font-bold text-[var(--foreground)]">
            Access Denied
          </h1>
          <p className="text-sm text-[var(--muted)]">
            Your account ({user?.role}) does not have permission to access this page.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <Link
              href="/playground"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white text-xs font-semibold hover:opacity-95 transition-opacity"
            >
              Go to Playground
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--card-hover)] transition-colors"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return <>{typeof children === "function" ? children(user) : children}</>;
}
