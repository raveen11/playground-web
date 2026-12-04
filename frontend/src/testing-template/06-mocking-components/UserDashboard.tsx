import React, { useState } from "react";
import { DataTable, Column } from "./DataTable";

export interface User {
  id: string;
  name: string;
  role: string;
  email: string;
}

export interface UserDashboardProps {
  users: User[];
  onDeleteUser?: (id: string) => void;
}

export function UserDashboard({ users, onDeleteUser }: UserDashboardProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const columns: Column<User>[] = [
    { key: "name", header: "User Name" },
    { key: "email", header: "Email Address" },
    { key: "role", header: "Role" },
  ];

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">User Management</h1>

      {selectedUser && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded" data-testid="selected-banner">
          <p>Selected User: <strong>{selectedUser.name}</strong> ({selectedUser.email})</p>
          {onDeleteUser && (
            <button
              onClick={() => {
                onDeleteUser(selectedUser.id);
                setSelectedUser(null);
              }}
              className="mt-2 px-3 py-1 bg-red-600 text-white rounded text-sm"
            >
              Delete Selected User
            </button>
          )}
        </div>
      )}

      {/* Heavy / Reusable Child Component */}
      <DataTable<User>
        data={users}
        columns={columns}
        onRowSelect={(user) => setSelectedUser(user)}
      />
    </div>
  );
}
