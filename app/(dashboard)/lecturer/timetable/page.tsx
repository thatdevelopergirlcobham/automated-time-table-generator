"use client";

import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

export default function LecturerTimetablePage() {
  const { user } = useAuth();
  const { timetables, courses } = useData();
  const mine = timetables.filter((t) => t.ownerId === user?.id);

  const byDay: Record<string, typeof mine> = Object.fromEntries(DAYS.map((d) => [d, []]));
  mine.forEach((t) => byDay[t.day]?.push(t));

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">My Timetable</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {DAYS.map((d) => (
          <div key={d} className="rounded-xl border border-border bg-card p-4">
            <h3 className="mb-2 text-sm font-semibold">{d}</h3>
            <div className="space-y-2">
              {byDay[d].length === 0 && <p className="text-sm text-foreground/60">No entries</p>}
              {byDay[d].map((t) => {
                const course = courses.find((c) => c.id === t.courseId);
                return (
                  <div key={t.id} className="rounded-md border border-border p-2">
                    <div className="text-sm font-medium">{course?.code} · {course?.title}</div>
                    <div className="text-xs text-foreground/70">{t.time} · {t.location}</div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
