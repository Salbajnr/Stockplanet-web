import type { Metadata } from "next";
import React from "react";
import "@/app/globals.css";
import { AuthProvider } from "@/app/providers";

export const metadata: Metadata = {
  title: "StockPlanet",
  description: "Stock trading and portfolio management platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
