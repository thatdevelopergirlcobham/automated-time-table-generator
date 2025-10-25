"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

export type Role = "admin" | "lecturer" | "student";

export type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  role: Role | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (role: Role, email: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Restore from localStorage (mock persistence)
    const raw = typeof window !== "undefined" ? localStorage.getItem("tt_auth") : null;
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as { user: User; role: Role };
        setUser(parsed.user);
        setRole(parsed.role);
      } catch {}
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // If authenticated and at /login, redirect to dashboard
    if (!loading && user && pathname === "/login") {
      const dest = role ? `/${role}` : "/";
      router.replace(dest);
    }
  }, [loading, pathname, router, user, role]);

  const login = async (r: Role, email: string) => {
    setLoading(true);
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 800));
    // Map to seeded IDs so data relations (courses/timetables) match
    let mapped: { id: string; name: string } | null = null;
    if (r === "admin" && email.toLowerCase() === "admin@chtc.edu") {
      mapped = { id: "u-admin", name: "Admin" };
    } else if (r === "lecturer" && email.toLowerCase() === "lecturer@chtc.edu") {
      mapped = { id: "u-lect1", name: "Dr. Ada" };
    } else if (r === "student" && email.toLowerCase() === "student@chtc.edu") {
      mapped = { id: "u-stud1", name: "Grace U." };
    }

    const mockUser: User = mapped
      ? { id: mapped.id, name: mapped.name, email }
      : { id: Math.random().toString(36).slice(2), name: email.split("@")[0] || "User", email };
    setUser(mockUser);
    setRole(r);
    if (typeof window !== "undefined") {
      localStorage.setItem("tt_auth", JSON.stringify({ user: mockUser, role: r }));
    }
    setLoading(false);
    const dest = r ? `/${r}` : "/";
    router.replace(dest);
  };

  const logout = () => {
    setUser(null);
    setRole(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("tt_auth");
    }
    router.replace("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, role, isAuthenticated: !!user, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
