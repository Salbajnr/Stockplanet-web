"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  History,
  BarChart3,
  Menu,
} from "lucide-react";

interface BottomNavProps {
  onMenuClick: () => void;
  isMenuActive?: boolean;
}

const navItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/dashboard/transactions",
    label: "History",
    icon: History,
  },
  {
    href: "/dashboard/reports",
    label: "Reports",
    icon: BarChart3,
  },
];

export function BottomNav({ onMenuClick, isMenuActive }: BottomNavProps) {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav">
      <ul className="bottom-nav-list">
        <li>
          <button
            className={`bottom-nav-menu-btn ${isMenuActive ? "active" : ""}`}
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <Menu className="bottom-nav-icon" />
            <span className="bottom-nav-label">Menu</span>
          </button>
        </li>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`bottom-nav-item ${isActive ? "active" : ""}`}
              >
                <Icon className="bottom-nav-icon" />
                <span className="bottom-nav-label">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

