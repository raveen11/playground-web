"use client";

import { AuthGuard } from "@/components/auth/AuthGuard";
import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { AdminCompaniesWorkspace } from "@/components/admin/AdminCompaniesWorkspace";

export default function AdminCompaniesPage() {
  return (
    <PlaygroundShell>
      <AuthGuard allowedRoles={["super_admin"]}>
        <AdminCompaniesWorkspace />
      </AuthGuard>
    </PlaygroundShell>
  );
}
