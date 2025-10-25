"use client";

import { useData } from "@/context/DataContext";

export default function AdminTimetablesPage() {
  const { timetables, courses, users, generateTimetable, clearTimetables } = useData();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={generateTimetable} className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-white">Generate Timetable</button>
        <button onClick={clearTimetables} className="rounded-md border border-border px-3 py-2 text-sm">Clear</button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="min-w-[720px] text-sm">
          <thead className="bg-foreground/5 text-left">
            <tr>
              <th className="px-3 py-2">Course</th>
              <th className="px-3 py-2">Owner</th>
              <th className="px-3 py-2">Role</th>
              <th className="px-3 py-2">Day</th>
              <th className="px-3 py-2">Time</th>
              <th className="px-3 py-2">Location</th>
            </tr>
          </thead>
          <tbody>
            {timetables.map((t) => {
              const course = courses.find((c) => c.id === t.courseId);
              const owner = users.find((u) => u.id === t.ownerId);
              return (
                <tr key={t.id} className="border-t border-border">
                  <td className="px-3 py-2">{course?.code} · {course?.title}</td>
                  <td className="px-3 py-2">{owner?.name}</td>
                  <td className="px-3 py-2 capitalize">{t.role}</td>
                  <td className="px-3 py-2">{t.day}</td>
                  <td className="px-3 py-2">{t.time}</td>
                  <td className="px-3 py-2">{t.location}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
