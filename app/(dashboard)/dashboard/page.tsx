"use client";

import { useAuth } from "@/context/AuthContext";
import { CalendarDays } from "lucide-react";

export default function DashboardHome() {
  const { user, role } = useAuth();

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-6 shadow">
        <div className="mb-2 flex items-center gap-2 text-lg font-semibold">
          <CalendarDays className="h-5 w-5 text-primary" />
          Welcome back, {user?.name}
        </div>
        <p className="text-sm text-foreground/70">You are signed in as {role}.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">Recent activity</div>
        <div className="rounded-xl border border-border bg-card p-6">Notifications</div>
      </div>
    </div>
  );
}
