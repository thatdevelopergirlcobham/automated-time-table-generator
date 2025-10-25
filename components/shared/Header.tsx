"use client";

import ThemeToggle from "@/components/shared/ThemeToggle";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { user, role, logout } = useAuth();

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-background px-4">
      <div className="text-sm font-semibold">College of Health Technology Calabar</div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="hidden text-sm md:block">
          <span className="font-medium">{user?.name}</span>
          {role ? <span className="text-foreground/60"> · {role}</span> : null}
        </div>
        <button
          onClick={logout}
          className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-white shadow hover:bg-primary/90"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
