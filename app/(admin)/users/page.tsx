"use client";

import { useState } from "react";
import { AdminLayout } from "@/app/components/AdminLayout";
import { BalanceAdjustmentDialog } from "@/app/components/BalanceAdjustmentDialog";
import { useAdmin } from "@/app/hooks/use-admin";
import { Loader2 } from "lucide-react";

export default function AdminUsers() {
  const { users, isLoading, isAdmin } = useAdmin();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  if (!isAdmin) {
    return <div>Not authorized</div>;
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Manage Users</h1>

        {isLoading ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">
                    Balance
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">
                    Admin
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user: any) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-3">
                      {user.firstName} {user.lastName}
                    </td>
                    <td className="px-6 py-3">{user.email}</td>
                    <td className="px-6 py-3 font-mono">${user.balance}</td>
                    <td className="px-6 py-3">
                      {user.isAdmin ? "Yes" : "No"}
                    </td>
                    <td className="px-6 py-3">
                      <button
                        onClick={() => setSelectedUserId(user.id)}
                        className="px-3 py-1 text-sm bg-primary text-white rounded hover:bg-primary/90"
                      >
                        Adjust Balance
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedUserId && (
          <BalanceAdjustmentDialog
            userId={selectedUserId}
            onClose={() => setSelectedUserId(null)}
          />
        )}
      </div>
    </AdminLayout>
  );
}
