"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";

export type Role = "admin" | "lecturer" | "student";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  departmentId: string;
};

export type Department = {
  id: string;
  name: string;
};

export type Course = {
  id: string;
  title: string;
  code: string;
  departmentId: string;
  lecturerId: string;
};

export type Timetable = {
  id: string;
  courseId: string;
  day: string; // Mon-Fri
  time: string; // e.g. 09:00 - 10:30
  location: string;
  role: "lecturer" | "student";
  ownerId: string; // user id
};

export type Notification = {
  id: string;
  message: string;
  date: string; // ISO
  read: boolean;
};

export type Activity = {
  id: string;
  description: string;
  date: string; // ISO
  user: string; // user name or id
};

type DataContextType = {
  users: User[];
  courses: Course[];
  departments: Department[];
  timetables: Timetable[];
  notifications: Notification[];
  activities: Activity[];
  // Users
  addUser: (u: Omit<User, "id">) => void;
  updateUser: (id: string, patch: Partial<Omit<User, "id">>) => void;
  deleteUser: (id: string) => void;
  // Departments
  addDepartment: (d: Omit<Department, "id">) => void;
  updateDepartment: (id: string, patch: Partial<Omit<Department, "id">>) => void;
  deleteDepartment: (id: string) => void;
  // Courses
  addCourse: (c: Omit<Course, "id">) => void;
  updateCourse: (id: string, patch: Partial<Omit<Course, "id">>) => void;
  deleteCourse: (id: string) => void;
  // Timetables
  generateTimetable: () => void;
  clearTimetables: () => void;
  // Notifications
  addNotification: (n: Omit<Notification, "id">) => void;
  markNotificationRead: (id: string) => void;
  // Activities
  addActivity: (a: Omit<Activity, "id">) => void;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const TIMES = [
  "08:00 - 09:30",
  "09:45 - 11:15",
  "11:30 - 13:00",
  "14:00 - 15:30",
  "15:45 - 17:15",
];

export function DataProvider({ children }: { children: ReactNode }) {
  const { user: currentUser } = useAuth();

  // Initial mock data
  const [departments, setDepartments] = useState<Department[]>([
    { id: "d-nur", name: "Nursing" },
    { id: "d-phm", name: "Pharmacy" },
    { id: "d-mls", name: "Medical Laboratory Science" },
  ]);

  const [users, setUsers] = useState<User[]>([
    { id: "u-admin", name: "Admin", email: "admin@chtc.edu", role: "admin", departmentId: "d-nur" },
    { id: "u-lect1", name: "Dr. Ada", email: "ada@chtc.edu", role: "lecturer", departmentId: "d-phm" },
    { id: "u-lect2", name: "Dr. Musa", email: "musa@chtc.edu", role: "lecturer", departmentId: "d-mls" },
    { id: "u-stud1", name: "Grace U.", email: "grace@chtc.edu", role: "student", departmentId: "d-phm" },
    { id: "u-stud2", name: "John B.", email: "john@chtc.edu", role: "student", departmentId: "d-mls" },
  ]);

  const [courses, setCourses] = useState<Course[]>([
    { id: "c-phm101", title: "Intro to Pharmacology", code: "PHM101", departmentId: "d-phm", lecturerId: "u-lect1" },
    { id: "c-mls201", title: "Hematology I", code: "MLS201", departmentId: "d-mls", lecturerId: "u-lect2" },
  ]);

  const [timetables, setTimetables] = useState<Timetable[]>([]);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: uid(), message: "System initialized", date: new Date().toISOString(), read: false },
    { id: uid(), message: "Welcome to the Automated Timetable System", date: new Date().toISOString(), read: false },
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    { id: uid(), description: "Admin added course PHM101", date: new Date().toISOString(), user: "Admin" },
    { id: uid(), description: "Lecturer Ada updated course MLS201", date: new Date().toISOString(), user: "Dr. Ada" },
  ]);

  // Users CRUD
  const addUser: DataContextType["addUser"] = (u) => {
    const nu = { id: uid(), ...u };
    setUsers((s) => [...s, nu]);
    setActivities((s) => [
      { id: uid(), description: `User created: ${nu.name}`, date: new Date().toISOString(), user: currentUser?.name || "system" },
      ...s,
    ]);
  };
  const updateUser: DataContextType["updateUser"] = (id, patch) => {
    setUsers((s) => s.map((u) => (u.id === id ? { ...u, ...patch } : u)));
    setActivities((s) => [
      { id: uid(), description: `User updated: ${id}`, date: new Date().toISOString(), user: currentUser?.name || "system" },
      ...s,
    ]);
  };
  const deleteUser: DataContextType["deleteUser"] = (id) => {
    setUsers((s) => s.filter((u) => u.id !== id));
    setActivities((s) => [
      { id: uid(), description: `User deleted: ${id}`, date: new Date().toISOString(), user: currentUser?.name || "system" },
      ...s,
    ]);
  };

  // Departments CRUD
  const addDepartment: DataContextType["addDepartment"] = (d) => {
    const nd = { id: uid(), ...d };
    setDepartments((s) => [...s, nd]);
  };
  const updateDepartment: DataContextType["updateDepartment"] = (id, patch) => {
    setDepartments((s) => s.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  };
  const deleteDepartment: DataContextType["deleteDepartment"] = (id) => {
    setDepartments((s) => s.filter((d) => d.id !== id));
  };

  // Courses CRUD
  const addCourse: DataContextType["addCourse"] = (c) => {
    const nc = { id: uid(), ...c };
    setCourses((s) => [...s, nc]);
    setActivities((s) => [
      { id: uid(), description: `Course created: ${nc.code}`, date: new Date().toISOString(), user: currentUser?.name || "system" },
      ...s,
    ]);
  };
  const updateCourse: DataContextType["updateCourse"] = (id, patch) => {
    setCourses((s) => s.map((c) => (c.id === id ? { ...c, ...patch } : c)));
    setActivities((s) => [
      { id: uid(), description: `Course updated: ${id}`, date: new Date().toISOString(), user: currentUser?.name || "system" },
      ...s,
    ]);
  };
  const deleteCourse: DataContextType["deleteCourse"] = (id) => {
    setCourses((s) => s.filter((c) => c.id !== id));
    setActivities((s) => [
      { id: uid(), description: `Course deleted: ${id}`, date: new Date().toISOString(), user: currentUser?.name || "system" },
      ...s,
    ]);
  };

  // Timetables
  const clearTimetables = () => setTimetables([]);
  const generateTimetable = () => {
    const entries: Timetable[] = [];
    const students = users.filter((u) => u.role === "student");

    for (let i = 0; i < Math.min(15, courses.length * 3); i++) {
      const course = courses[i % courses.length];
      const day = DAYS[i % DAYS.length];
      const time = TIMES[i % TIMES.length];
      const location = `Room ${100 + i}`;

      // Lecturer entry
      entries.push({
        id: uid(),
        courseId: course.id,
        day,
        time,
        location,
        role: "lecturer",
        ownerId: course.lecturerId,
      });

      // A few student entries per course
      const s1 = students[i % students.length];
      const s2 = students[(i + 1) % students.length];
      if (s1)
        entries.push({ id: uid(), courseId: course.id, day, time, location, role: "student", ownerId: s1.id });
      if (s2 && s2.id !== s1?.id)
        entries.push({ id: uid(), courseId: course.id, day, time, location, role: "student", ownerId: s2.id });
    }

    setTimetables(entries);
    setActivities((s) => [
      { id: uid(), description: `Generated ${entries.length} timetable entries`, date: new Date().toISOString(), user: currentUser?.name || "system" },
      ...s,
    ]);
    setNotifications((s) => [
      { id: uid(), message: "New timetables generated", date: new Date().toISOString(), read: false },
      ...s,
    ]);
  };

  // Notifications
  const addNotification: DataContextType["addNotification"] = (n) => {
    setNotifications((s) => [{ id: uid(), ...n }, ...s]);
  };
  const markNotificationRead: DataContextType["markNotificationRead"] = (id) => {
    setNotifications((s) => s.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  // Activities
  const addActivity: DataContextType["addActivity"] = (a) => {
    setActivities((s) => [{ id: uid(), ...a }, ...s]);
  };

  const value = useMemo<DataContextType>(
    () => ({
      users,
      courses,
      departments,
      timetables,
      notifications,
      activities,
      addUser,
      updateUser,
      deleteUser,
      addDepartment,
      updateDepartment,
      deleteDepartment,
      addCourse,
      updateCourse,
      deleteCourse,
      generateTimetable,
      clearTimetables,
      addNotification,
      markNotificationRead,
      addActivity,
    }),
    [users, courses, departments, timetables, notifications, activities]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
