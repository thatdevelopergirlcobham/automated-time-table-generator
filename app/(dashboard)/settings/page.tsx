"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useData } from "@/context/DataContext";

export default function SettingsPage() {
  const { user } = useAuth();
  const { updateUser } = useData();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) updateUser(user.id, { name: form.name, email: form.email });
  };

  return (
    <div className="mx-auto max-w-lg space-y-4">
      <h1 className="text-xl font-semibold">Settings</h1>
      <form onSubmit={onSubmit} className="rounded-xl border border-border bg-card p-6 shadow space-y-4">
        <div>
          <label className="mb-1 block text-sm">Name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required />
        </div>
        <div>
          <label className="mb-1 block text-sm">Email</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm" required />
        </div>
        <div className="text-right">
          <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white">Save Changes</button>
        </div>
      </form>
    </div>
  );
}
