"use client";

import { useState } from "react";
import { useData, User, Department } from "@/context/DataContext";

export default function AdminUsersPage() {
  const { users, departments, addUser, updateUser, deleteUser } = useData();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState<Omit<User, "id">>({ name: "", email: "", role: "student", departmentId: departments[0]?.id || "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateUser(editing.id, form);
    } else {
      addUser(form);
    }
    setOpen(false);
    setEditing(null);
    setForm({ name: "", email: "", role: "student", departmentId: departments[0]?.id || "" });
  };

  const startEdit = (u: User) => {
    setEditing(u);
    setForm({ name: u.name, email: u.email, role: u.role, departmentId: u.departmentId });
    setOpen(true);
  };

  const roles: User["role"][] = ["admin", "lecturer", "student"];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Manage Users</h1>
        <button onClick={() => setOpen(true)} className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-white">Add User</button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="min-w-full text-sm">
          <thead className="bg-foreground/5 text-left">
            <tr>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Email</th>
              <th className="px-3 py-2">Role</th>
              <th className="px-3 py-2">Department</th>
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-border">
                <td className="px-3 py-2">{u.name}</td>
                <td className="px-3 py-2">{u.email}</td>
                <td className="px-3 py-2 capitalize">{u.role}</td>
                <td className="px-3 py-2">{departments.find((d) => d.id === u.departmentId)?.name || "-"}</td>
                <td className="px-3 py-2 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => startEdit(u)} className="rounded-md border border-border px-3 py-1">Edit</button>
                    <button onClick={() => confirm("Delete user?") && deleteUser(u.id)} className="rounded-md bg-red-600 px-3 py-1 text-white">Delete</button>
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
            <h2 className="mb-4 text-lg font-semibold">{editing ? "Edit User" : "Add User"}</h2>
            <form onSubmit={onSubmit} className="space-y-3">
              <div>
                <label className="mb-1 block text-sm">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required />
              </div>
              <div>
                <label className="mb-1 block text-sm">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required />
              </div>
              <div>
                <label className="mb-1 block text-sm">Role</label>
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as User["role"] })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                  {roles.map((r) => (
                    <option key={r} value={r} className="capitalize">{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm">Department</label>
                <select value={form.departmentId} onChange={(e) => setForm({ ...form, departmentId: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm">
                  {departments.map((d: Department) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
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
