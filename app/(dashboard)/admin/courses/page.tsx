"use client";

import { useState } from "react";
import { useData, Course, Department, User } from "@/context/DataContext";

export default function AdminCoursesPage() {
  const { courses, departments, users, addCourse, updateCourse, deleteCourse } = useData();
  const lecturers = users.filter((u) => u.role === "lecturer");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [form, setForm] = useState<Omit<Course, "id">>({ title: "", code: "", departmentId: departments[0]?.id || "", lecturerId: lecturers[0]?.id || "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateCourse(editing.id, form);
    } else {
      addCourse(form);
    }
    setOpen(false);
    setEditing(null);
    setForm({ title: "", code: "", departmentId: departments[0]?.id || "", lecturerId: lecturers[0]?.id || "" });
  };

  const startEdit = (c: Course) => {
    setEditing(c);
    setForm({ title: c.title, code: c.code, departmentId: c.departmentId, lecturerId: c.lecturerId });
    setOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Manage Courses</h1>
        <button onClick={() => setOpen(true)} className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-white">Add Course</button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="min-w-full text-sm">
          <thead className="bg-foreground/5 text-left">
            <tr>
              <th className="px-3 py-2">Code</th>
              <th className="px-3 py-2">Title</th>
              <th className="px-3 py-2">Department</th>
              <th className="px-3 py-2">Lecturer</th>
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="border-t border-border">
                <td className="px-3 py-2 font-medium">{c.code}</td>
                <td className="px-3 py-2">{c.title}</td>
                <td className="px-3 py-2">{departments.find((d) => d.id === c.departmentId)?.name}</td>
                <td className="px-3 py-2">{users.find((u) => u.id === c.lecturerId)?.name}</td>
                <td className="px-3 py-2 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => startEdit(c)} className="rounded-md border border-border px-3 py-1">Edit</button>
                    <button onClick={() => confirm("Delete course?") && deleteCourse(c.id)} className="rounded-md bg-red-600 px-3 py-1 text-white">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-md rounded-xl border border-border bg-card p-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="mb-4 text-lg font-semibold">{editing ? "Edit Course" : "Add Course"}</h2>
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-sm">Code</label>
                <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required />
              </div>
              <div>
                <label className="mb-1 block text-sm">Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required />
              </div>
              <div>
                <label className="mb-1 block text-sm">Department</label>
                <select value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                  {departments.map((d: Department) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm">Lecturer</label>
                <select value={form.lecturerId} onChange={(e) => setForm({ ...form, lecturerId: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                  {lecturers.map((l: User) => (
                    <option key={l.id} value={l.id}>{l.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button type="button" onClick={() => setOpen(false)} className="rounded-md border border-border px-3 py-2 text-sm">Cancel</button>
                <button type="submit" className="rounded-md bg-primary px-3 py-2 text-sm text-white">{editing ? "Save" : "Create"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
