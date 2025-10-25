"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const roles = ["student", "lecturer", "admin"] as const;

type Role = typeof roles[number];

export default function LoginPage() {
  const [active, setActive] = useState<Role>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>("");
  const { login, loading } = useAuth();

  // Allowed demo credentials per role
  const allowed: Record<Role, { email: string; password: string }> = {
    student: { email: "student@chtc.edu", password: "student123" },
    lecturer: { email: "lecturer@chtc.edu", password: "lecturer123" },
    admin: { email: "admin@chtc.edu", password: "admin123" },
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const creds = allowed[active];
    const providedEmail = email.trim().toLowerCase();
    if (!providedEmail || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
    const isValid = providedEmail === creds.email && password === creds.password;
    if (!isValid) {
      setError("Invalid email or password.");
      return;
    }
    await login(active, email.trim());
  };

  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-lg">
      <div className="mb-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>
      </div>
      <h1 className="mb-6 text-center text-2xl font-bold">Sign in</h1>

      <div className="mb-6 grid grid-cols-3 gap-2">
        {roles.map((r) => (
          <button
            key={r}
            onClick={() => setActive(r)}
            className={`rounded-md px-3 py-2 text-sm capitalize ${
              active === r
                ? "bg-primary text-white"
                : "border border-border bg-background text-foreground hover:bg-foreground/5"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {error && (
          <div className="rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600">
            {error}
          </div>
        )}
        <div>
          <label className="mb-1 block text-sm">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={allowed[active].email}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-0 focus:border-primary"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none ring-0 focus:border-primary"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-white shadow hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <Spinner /> Logging in...
            </span>
          ) : (
            "Login"
          )}
        </button>
        <p className="pt-2 text-center text-xs text-foreground/60">
          Demo credentials — Admin: admin@chtc.edu / admin123 · Lecturer: lecturer@chtc.edu / lecturer123 · Student: student@chtc.edu / student123
        </p>
      </form>
    </div>
  );
}

function Spinner() {
  return (
    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
  );
}
