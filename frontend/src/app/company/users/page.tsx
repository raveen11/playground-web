"use client";

import { AuthGuard } from "@/components/auth/AuthGuard";
import { PlaygroundShell } from "@/components/playground/PlaygroundShell";
import { CompanyUsersWorkspace } from "@/components/company/CompanyUsersWorkspace";

export default function CompanyUsersPage() {
  return (
    <PlaygroundShell>
      <AuthGuard allowedRoles={["company_admin", "super_admin"]}>
        <CompanyUsersWorkspace />
      </AuthGuard>
    </PlaygroundShell>
  );
}
