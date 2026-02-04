"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Users, LogOut } from "lucide-react";

export function AdminSidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-primary">Admin</h2>
        <p className="text-sm text-gray-600">{session?.user?.name}</p>
      </div>

      <nav className="space-y-2">
        <Link
          href="/admin"
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
            pathname === "/admin"
              ? "bg-primary text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          <LayoutGrid className="h-5 w-5" />
          Dashboard
        </Link>

        <Link
          href="/admin/users"
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
            pathname === "/admin/users"
              ? "bg-primary text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          <Users className="h-5 w-5" />
          Users
        </Link>
      </nav>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex items-center gap-3 w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
        >
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
