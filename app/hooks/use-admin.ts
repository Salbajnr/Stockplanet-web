"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

async function fetchAdminUsers() {
  const response = await fetch("/api/admin/users");
  if (!response.ok) throw new Error("Failed to fetch users");
  return response.json();
}

export function useAdmin() {
  const { data: session } = useSession();

  const {
    data: users = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["admin-users"],
    queryFn: fetchAdminUsers,
    enabled: !!(session?.user as any)?.isAdmin,
  });

  return {
    users,
    isLoading,
    error,
    isAdmin: (session?.user as any)?.isAdmin,
  };
}
