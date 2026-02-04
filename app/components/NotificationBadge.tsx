"use client";

import * as React from "react";
import { Bell } from "lucide-react";

interface NotificationBadgeProps {
  count: number;
  onClick: () => void;
}

export function NotificationBadge({ count, onClick }: NotificationBadgeProps) {
  return (
    <button
      className="notification-badge"
      onClick={onClick}
      aria-label="Notifications"
    >
      <Bell className="notification-icon" />
      {count > 0 && (
        <span className="notification-count">{count}</span>
      )}
    </button>
  );
}

