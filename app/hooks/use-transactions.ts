"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

async function fetchTransactions() {
  const response = await fetch("/api/transactions");
  if (!response.ok) throw new Error("Failed to fetch transactions");
  return response.json();
}

export function useTransactions() {
  const { data: session } = useSession();

  const {
    data: transactions = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["transactions"],
    queryFn: fetchTransactions,
    enabled: !!session?.user,
  });

  return {
    transactions,
    isLoading,
    error,
    refetch,
  };
}
