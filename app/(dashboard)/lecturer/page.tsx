"use client";

import { useData } from "@/context/DataContext";

export default function LecturerHomePage() {
  const { notifications, activities } = useData();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold">Notifications</h2>
        <ul className="space-y-2">
          {notifications.slice(0, 10).map((n) => (
            <li key={n.id} className="flex items-start justify-between rounded-md border border-border p-3">
              <div>
                <p className="text-sm">{n.message}</p>
                <p className="text-xs text-muted">{new Date(n.date).toLocaleString()}</p>
              </div>
              {!n.read && <span className="mt-1 h-2 w-2 rounded-full bg-primary" />}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-border bg-card p-6 shadow">
        <h2 className="mb-4 text-lg font-semibold">Recent Activity</h2>
        <ul className="space-y-2">
          {activities.slice(0, 10).map((a) => (
            <li key={a.id} className="rounded-md border border-border p-3">
              <p className="text-sm">{a.description}</p>
              <p className="text-xs text-muted">{a.user} · {new Date(a.date).toLocaleString()}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
