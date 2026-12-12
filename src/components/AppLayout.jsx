import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "@/components/Navbar";

/**
 * Shared layout for authenticated pages.
 */
export function AppLayout() {
  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <Outlet />
    </div>
  );
}
