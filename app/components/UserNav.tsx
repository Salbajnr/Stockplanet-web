"use client";

import { useSession, signOut } from "next-auth/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export function UserNav() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg"
      >
        {session?.user?.name}
        <ChevronDown className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200">
          <button
            onClick={() => {
              signOut({ callbackUrl: "/" });
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-lg text-red-600"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
