"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { CalendarDays, Users, Settings as Cog, BookOpen, LayoutDashboard } from "lucide-react";

export default function Sidebar() {
  const { role } = useAuth();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-background p-4 md:block">
      <div className="flex items-center gap-2 px-2 py-3">
        <CalendarDays className="h-5 w-5 text-primary" />
        <span className="text-sm font-bold">Automated Timetable</span>
      </div>
      <nav className="mt-4 space-y-1">
        {role === "admin" && (
          <>
            <NavItem href="/admin" label="Dashboard" icon={<LayoutDashboard className="h-4 w-4" />} />
            <NavItem href="/admin/users" label="Manage Users" icon={<Users className="h-4 w-4" />} />
            <NavItem href="/admin/courses" label="Manage Courses" icon={<BookOpen className="h-4 w-4" />} />
            <NavItem href="/admin/timetables" label="Generate Timetables" icon={<CalendarDays className="h-4 w-4" />} />
          </>
        )}
        {role === "lecturer" && (
          <>
            <NavItem href="/lecturer" label="Dashboard" icon={<LayoutDashboard className="h-4 w-4" />} />
            <NavItem href="/lecturer/timetable" label="My Timetable" icon={<CalendarDays className="h-4 w-4" />} />
            <NavItem href="/lecturer/courses" label="My Courses" icon={<BookOpen className="h-4 w-4" />} />
          </>
        )}
        {role === "student" && (
          <>
            <NavItem href="/student" label="Dashboard" icon={<LayoutDashboard className="h-4 w-4" />} />
            <NavItem href="/student/timetable" label="My Timetable" icon={<CalendarDays className="h-4 w-4" />} />
          </>
        )}
        <div className="pt-2">
          <NavItem href="/settings" label="Settings" icon={<Cog className="h-4 w-4" />} />
        </div>
      </nav>
    </aside>
  );
}

function NavItem({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-foreground/5"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
