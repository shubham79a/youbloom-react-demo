import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

/**
 * Top navigation bar for authenticated pages.
 */
export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="rounded-md bg-primary px-2.5 py-1 text-sm font-bold tracking-wide text-primary-foreground">
            youbloom
          </span>
          <span className="hidden text-sm font-medium text-muted-foreground sm:inline">
            Directory Demo
          </span>
        </Link>

        <div className="flex items-center gap-3">
          {user?.phone && (
            <span className="hidden items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground sm:inline-flex">
              <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {user.phone}
            </span>
          )}
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
