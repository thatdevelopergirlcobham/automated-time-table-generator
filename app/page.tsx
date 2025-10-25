import { CalendarDays, User, GraduationCap, Settings } from 'lucide-react';

/**
 * The main public-facing landing page for the application.
 * It explains the purpose of the system and links to the login page.
 */
export default function WelcomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-background text-foreground">
      {/* === Hero Section === */}
      {/* This is the first thing users see. It has the app name and a login button. */}
      <section className="flex w-full flex-col items-center justify-center p-8 py-24 text-center sm:py-32 md:py-40">
        <div className="mb-6 rounded-full bg-primary/10 p-4">
          <CalendarDays size={48} className="text-primary" />
        </div>
        <h3 className="text-lg font-semibold uppercase tracking-wide text-primary">
          College of Health Technology Calabar
        </h3>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Automated Timetable System
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-foreground/80 md:text-xl">
          Streamline your academic schedule. Access your timetable, manage
          courses, and optimize your learning and teaching experience—all in one
          place.
        </p>
        <a
          href="/login"
          className="mt-10 inline-block transform rounded-lg bg-primary px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl"
        >
          Access Your Dashboard
        </a>
      </section>

      {/* === Features Section ("How to use it") === */}
      {/* This section explains the value for each user role. */}
      <section className="w-full bg-white py-16 dark:bg-gray-900 md:py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              A Tailored Experience for Everyone
            </h2>
            <p className="mt-4 text-lg text-foreground/70">
              Our system is designed to meet the unique needs of our college
              community.
            </p>
          </div>

          {/* Grid for roles */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Card 1: Students */}
            <div className="flex flex-col items-center rounded-xl border border-border bg-background p-6 text-center shadow-lg">
              <div className="mb-4 rounded-full bg-blue-100 p-3 dark:bg-blue-900/50">
                <User size={32} className="text-blue-600 dark:text-blue-300" />
              </div>
              <h3 className="mb-2 text-2xl font-semibold">For Students</h3>
              <p className="text-foreground/80">
                Never miss a class. Instantly access your personal timetable,
                see updates in real-time, and plan your study schedule with ease.
              </p>
            </div>

            {/* Card 2: Lecturers */}
            <div className="flex flex-col items-center rounded-xl border border-border bg-background p-6 text-center shadow-lg">
              <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-900/50">
                <GraduationCap
                  size={32}
                  className="text-green-600 dark:text-green-300"
                />
              </div>
              <h3 className="mb-2 text-2xl font-semibold">For Lecturers</h3>
              <p className="text-foreground/80">
                Manage your teaching schedule effortlessly. View your assigned
                courses, check room availability, and receive notifications.
              </p>
            </div>

            {/* Card 3: Admins */}
            <div className="flex flex-col items-center rounded-xl border border-border bg-background p-6 text-center shadow-lg">
              <div className="mb-4 rounded-full bg-purple-100 p-3 dark:bg-purple-900/50">
                <Settings
                  size={32}
                  className="text-purple-600 dark:text-purple-300"
                />
              </div>
              <h3 className="mb-2 text-2xl font-semibold">For Administration</h3>
              <p className="text-foreground/80">
                The ultimate control center. Automatically generate complex
                timetables, manage all courses, and resolve conflicts in
                minutes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* === Footer Section === */}
      <footer className="w-full p-8 text-center text-foreground/60">
        <p>
          &copy; {new Date().getFullYear()} College of Health Technology
          Calabar. All rights reserved.
        </p>
      </footer>
    </main>
  );
}

