"use client";

import { AuthGuard } from "@/components/auth/AuthGuard";
import { AdminCompaniesWorkspace } from "@/components/admin/AdminCompaniesWorkspace";

export default function PlaygroundCompaniesPage() {
  return (
    <AuthGuard allowedRoles={["super_admin"]}>
      <AdminCompaniesWorkspace />
    </AuthGuard>
  );
}

