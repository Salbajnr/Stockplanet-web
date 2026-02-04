"use client";

import { useSession, signOut } from "next-auth/react";
import type { Session } from "next-auth";

export function useAuth() {
  const { data: session, status } = useSession();

  return {
    user: session?.user,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    session,
    signOut: () => signOut({ callbackUrl: "/" }),
  };
}
