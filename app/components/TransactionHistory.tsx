"use client";

import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

async function fetchTransactions() {
  const response = await fetch("/api/transactions");
  if (!response.ok) throw new Error("Failed to fetch transactions");
  return response.json();
}

export function TransactionHistory() {
  const { data: session } = useSession();
  const { data: transactions = [], isLoading } = useQuery({
    queryKey: ["transactions"],
    queryFn: fetchTransactions,
    enabled: !!session?.user,
  });

  if (isLoading) return <div>Loading transactions...</div>;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
      <div className="space-y-2">
        {transactions.map((tx: any) => (
          <div
            key={tx.id}
            className="flex justify-between items-center p-3 bg-gray-50 rounded"
          >
            <div>
              <p className="font-medium">{tx.description}</p>
              <p className="text-sm text-gray-600">
                {new Date(tx.createdAt).toLocaleDateString()}
              </p>
            </div>
            <p
              className={`font-semibold ${
                tx.amount >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {tx.amount >= 0 ? "+" : ""}{tx.amount}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
