import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck,
  CreditCard,
  FileHeart,
  FlaskConical,
  HeartPulse,
  LayoutDashboard,
  Pill,
  Search,
  ShieldCheck,
  Stethoscope,
  UsersRound,
  Video,
} from "lucide-react";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";

type HowToUseProps = {
  isDark?: boolean;
  onToggleTheme?: () => void;
};

const steps = [
  {
    title: "Create your workspace",
    desc: "Register your hospital, invite care teams, and assign roles for admins, doctors, billing, pharmacy, and laboratory staff.",
    icon: LayoutDashboard,
  },
  {
    title: "Add patients and records",
    desc: "Create patient profiles, upload medical history, attach reports, and keep every record inside a secure timeline.",
    icon: UsersRound,
  },
  {
    title: "Schedule care",
    desc: "Book appointments, assign doctors, open telemedicine sessions, and manage daily triage from the dashboard.",
    icon: CalendarCheck,
  },
  {
    title: "Run clinical operations",
    desc: "Issue prescriptions, request lab tests, review reports, manage pharmacy items, and generate billing records.",
    icon: Stethoscope,
  },
];

const modules = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Patients", icon: UsersRound },
  { label: "Appointments", icon: CalendarCheck },
  { label: "Telemedicine", icon: Video },
  { label: "Laboratory", icon: FlaskConical },
  { label: "Pharmacy", icon: Pill },
  { label: "Billing", icon: CreditCard },
  { label: "Records", icon: FileHeart },
];

export default function HowToUse({ isDark, onToggleTheme }: HowToUseProps) {
  return (
    <main className="min-h-screen bg-[#f7f9ff] text-slate-950 dark:bg-[#182136] dark:text-white">
      <section className="relative isolate overflow-hidden px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_8%,rgba(190,206,255,0.9),transparent_30%),radial-gradient(circle_at_86%_14%,rgba(207,243,255,0.95),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f5f7ff_54%,#eef5ff_100%)] dark:bg-[radial-gradient(circle_at_12%_8%,rgba(139,130,246,0.28),transparent_30%),radial-gradient(circle_at_86%_14%,rgba(82,181,255,0.2),transparent_28%),linear-gradient(180deg,#151d31_0%,#182136_54%,#202940_100%)]" />

        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-[2rem] border border-white/70 bg-white/62 px-4 shadow-[0_18px_70px_rgba(91,115,180,0.14)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-indigo-400 text-white shadow-lg shadow-sky-300/40">
              <HeartPulse className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-black">MediCare</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <Link
              to="/register"
              className="hidden h-11 items-center justify-center rounded-full bg-[#182136] px-5 text-sm font-semibold text-white shadow-[0_16px_36px_rgba(15,23,42,0.2)] transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950 sm:inline-flex"
            >
              Get started
            </Link>
          </div>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-10 py-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/64 px-4 py-2 text-sm font-bold text-indigo-600 shadow-lg shadow-indigo-100/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Platform guide
            </p>
            <h1 className="mt-7 text-5xl font-black leading-[1.03] tracking-normal sm:text-6xl">
              How to use the MediCare platform.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Follow this simple workflow to move from account setup to daily
              clinical operations across your hospital.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-300 to-indigo-400 px-6 text-base font-black text-white shadow-xl shadow-sky-300/40 transition hover:-translate-y-0.5"
              >
                Create account
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                to="/login"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/80 bg-white/72 px-6 text-base font-black text-slate-800 shadow-lg shadow-slate-200/60 backdrop-blur-xl transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white dark:shadow-indigo-950/30"
              >
                Sign in
              </Link>
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-white/80 bg-white/62 p-5 shadow-[0_30px_100px_rgba(80,104,160,0.16)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40 sm:p-8">
            <div className="flex items-center gap-3 rounded-full border border-white/80 bg-white/78 p-2 shadow-inner shadow-slate-100 dark:border-white/10 dark:bg-white/10 dark:shadow-none">
              <Search className="ml-3 h-5 w-5 text-slate-400" aria-hidden="true" />
              <span className="flex-1 text-sm font-semibold text-slate-400">
                Find patients, appointments, reports...
              </span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <div
                    key={module.label}
                    className="rounded-[1.75rem] border border-white/80 bg-white/78 p-4 shadow-lg shadow-slate-200/50 dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30"
                  >
                    <Icon className="h-6 w-6 text-indigo-500" aria-hidden="true" />
                    <p className="mt-4 text-sm font-black">{module.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.title}
                  className="rounded-[2rem] border border-white/80 bg-white/72 p-6 shadow-[0_20px_70px_rgba(80,104,160,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-indigo-400 text-white shadow-lg shadow-sky-300/40">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-black text-indigo-500 dark:bg-white/10">
                      Step {index + 1}
                    </span>
                  </div>
                  <h2 className="mt-7 text-xl font-black tracking-normal">
                    {step.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-300">
                    {step.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
