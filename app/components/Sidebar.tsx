"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  User,
  Bell,
  Settings,
  HelpCircle,
  History,
  FileText,
  BarChart3,
  LogOut,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    label: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
  {
    label: "Notifications",
    href: "/dashboard/notifications",
    icon: Bell,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    label: "Support",
    href: "/dashboard/support",
    icon: HelpCircle,
  },
  {
    label: "Transaction History",
    href: "/dashboard/transactions",
    icon: History,
  },
  {
    label: "Reports",
    href: "/dashboard/reports",
    icon: BarChart3,
  },
  {
    label: "Statement",
    href: "/dashboard/statement",
    icon: FileText,
  },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const sidebarRef = React.useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Handle click outside to close (mobile only)
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen && isMobile) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, isMobile]);

  // Handle escape key
  React.useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // Get user's display name
  const userName = React.useMemo(() => {
    if (session?.user?.name) {
      return session.user.name;
    }
    if (session?.user?.email) {
      return session.user.email.split("@")[0];
    }
    return "User";
  }, [session]);

  // Don't render on mobile if closed
  if (!isOpen && isMobile) {
    return null;
  }

  const SidebarContent = () => (
    <aside ref={sidebarRef} className={`sidebar ${isMobile ? "sidebar-mobile" : "sidebar-desktop"}`}>
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="sidebar-user">
          <div className="sidebar-avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{userName}</span>
            <span className="sidebar-user-email">{session?.user?.email || "user@example.com"}</span>
          </div>
        </div>
        {isMobile && (
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      {/* Menu Items */}
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`sidebar-menu-item ${isActive ? "active" : ""}`}
                  onClick={onClose}
                >
                  <Icon className="sidebar-menu-icon" />
                  <span className="sidebar-menu-label">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="sidebar-footer">
        <button
          className="sidebar-logout"
          onClick={() => {
            onClose();
            signOut({ callbackUrl: "/" });
          }}
        >
          <LogOut className="sidebar-menu-icon" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );

  // Mobile slide-in sidebar with backdrop
  if (isMobile) {
    return (
      <>
        <div className="sidebar-overlay" onClick={onClose} />
        <SidebarContent />
      </>
    );
  }

  return <SidebarContent />;
}

