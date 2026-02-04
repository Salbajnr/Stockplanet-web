"use client";

import React from "react";
import { useSession } from "next-auth/react";
import NotificationBadge from "./NotificationBadge";

export default function DashboardHeader() {
  const { data: session } = useSession();
  const name = session?.user?.name || "User";
  const firstName = name.split(" ")[0];

  return (
    <header className="w-full bg-white">
      <div className="flex items-center justify-between py-3 px-2 sm:px-0">
        <div className="text-lg font-medium text-slate-800">Hello, {firstName}</div>

        <div>
          <NotificationBadge count={3} />
        </div>
      </div>
    </header>
  );
}
"use client";

import * as React from "react";
import { Bell } from "lucide-react";
import { NotificationBadge } from "./NotificationBadge";

interface DashboardHeaderProps {
  userName: string;
}

export function DashboardHeader({ userName }: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header-left">
        <h1 className="dashboard-greeting">Hallo, {userName}</h1>
      </div>
      <div className="dashboard-header-right">
        <NotificationBadge count={3} onClick={() => {}} />
      </div>
    </header>
  );
}

