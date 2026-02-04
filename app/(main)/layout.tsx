"use client";

import * as React from "react";
import { useIsMobile } from "@/app/hooks/use-mobile";
import { Sidebar } from "@/app/components/Sidebar";
import { BottomNav } from "@/app/components/BottomNav";

interface MainLayoutProps {
  children: React.ReactNode;
}

