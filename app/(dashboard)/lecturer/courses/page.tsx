"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useData, Course } from "@/context/DataContext";

export default function LecturerCoursesPage() {
  const { user } = useAuth();
  const { courses, updateCourse } = useData();
  const mine = courses.filter((c) => c.lecturerId === user?.id);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [form, setForm] = useState({ title: "", code: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateCourse(editing.id, { title: form.title, code: form.code });
      setOpen(false);
      setEditing(null);
    }
  };

  const startEdit = (c: Course) => {
    setEditing(c);
    setForm({ title: c.title, code: c.code });
    setOpen(true);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">My Courses</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {mine.map((c) => (
          <div key={c.id} className="rounded-xl border border-border bg-card p-4">
            <div className="mb-1 text-sm font-semibold">{c.code}</div>
            <div className="text-sm">{c.title}</div>
            <div className="pt-2">
              <button onClick={() => startEdit(c)} className="rounded-md border border-border px-3 py-1 text-sm">Edit</button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-xl border border-border bg-card p-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="mb-4 text-lg font-semibold">Edit Course</h2>
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-sm">Code</label>
                <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required />
              </div>
              <div>
                <label className="mb-1 block text-sm">Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button type="button" onClick={() => setOpen(false)} className="rounded-md border border-border px-3 py-2 text-sm">Cancel</button>
                <button type="submit" className="rounded-md bg-primary px-3 py-2 text-sm text-white">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
