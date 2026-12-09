"use client";

import { AuthGuard } from "@/components/auth/AuthGuard";
import { CompanyUsersWorkspace } from "@/components/company/CompanyUsersWorkspace";

export default function PlaygroundTeamPage() {
  return (
    <AuthGuard allowedRoles={["company_admin", "super_admin"]}>
      <CompanyUsersWorkspace />
    </AuthGuard>
  );
}

