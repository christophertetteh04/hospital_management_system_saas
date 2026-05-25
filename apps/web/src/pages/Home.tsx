import React, { useEffect, useRef } from "react";
import { useAuthStore } from "@/lib/store/auth.store";
import {
  Activity,
  Bell,
  CalendarCheck,
  Camera,
  ChevronRight,
  CreditCard,
  FileHeart,
  FlaskConical,
  HeartPulse,
  Home as HomeIcon,
  LayoutDashboard,
  LockKeyhole,
  MessageCircle,
  Pill,
  Plus,
  ReceiptText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  TestTube2,
  UserRound,
  UsersRound,
  Video,
  WalletCards,
} from "lucide-react";
import { Link } from "react-router-dom";
import Typed from "typed.js";
import ScrollReveal from "scrollreveal";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";

type HomeProps = {};

const stats = [
  {
    label: "Appointments",
    value: "128",
    detail: "+18 today",
    icon: CalendarCheck,
    tint: "from-blue-50 to-white text-indigo-600",
  },
  {
    label: "Patients",
    value: "4.8k",
    detail: "92 active",
    icon: UsersRound,
    tint: "from-lavender-100 to-white text-violet-600",
  },
  {
    label: "Revenue",
    value: "$64k",
    detail: "Settled",
    icon: WalletCards,
    tint: "from-cyan-100 to-white text-cyan-600",
  },
  {
    label: "Prescriptions",
    value: "316",
    detail: "24 pending",
    icon: Pill,
    tint: "from-slate-100 to-white text-slate-600",
  },
];

const services = [
  {
    title: "Appointments",
    desc: "Smart scheduling",
    icon: CalendarCheck,
    accent: "bg-sky-100 text-sky-600",
  },
  {
    title: "Telemedicine",
    desc: "HD virtual consults",
    icon: Video,
    accent: "bg-violet-100 text-violet-600",
  },
  {
    title: "Laboratory",
    desc: "Live report status",
    icon: FlaskConical,
    accent: "bg-cyan-100 text-cyan-600",
  },
  {
    title: "Pharmacy",
    desc: "Refills and stock",
    icon: Pill,
    accent: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Billing",
    desc: "Claims and invoices",
    icon: CreditCard,
    accent: "bg-sky-100 text-sky-600",
  },
  {
    title: "Medical Records",
    desc: "Encrypted history",
    icon: FileHeart,
    accent: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Emergency Care",
    desc: "Rapid triage board",
    icon: HeartPulse,
    accent: "bg-violet-100 text-violet-600",
  },
  {
    title: "Prescriptions",
    desc: "AI dose checks",
    icon: ReceiptText,
    accent: "bg-slate-100 text-slate-600",
  },
];

const screens = [
  { title: "Splash Screen", icon: Sparkles, metric: "MediCare OS" },
  { title: "Authentication", icon: LockKeyhole, metric: "Face ID ready" },
  { title: "Home Dashboard", icon: LayoutDashboard, metric: "4 live KPIs" },
  { title: "Patient Management", icon: UsersRound, metric: "4,812 profiles" },
  {
    title: "Appointment Booking",
    icon: CalendarCheck,
    metric: "12 slots open",
  },
  { title: "Doctor Dashboard", icon: Stethoscope, metric: "36 consults" },
  { title: "Billing Screen", icon: CreditCard, metric: "$64k cleared" },
  { title: "Prescription Screen", icon: Pill, metric: "316 orders" },
  { title: "Laboratory Reports", icon: TestTube2, metric: "94 results" },
  { title: "Pharmacy Module", icon: ReceiptText, metric: "1,240 SKUs" },
  { title: "Notifications", icon: Bell, metric: "18 priority" },
  { title: "Profile Settings", icon: Settings, metric: "Secure sync" },
  { title: "Analytics Dashboard", icon: Activity, metric: "98.2% uptime" },
  { title: "Telemedicine Screen", icon: Video, metric: "HD call suite" },
  { title: "Medical Records", icon: FileHeart, metric: "EHR timeline" },
];

const schedule = [
  { time: "09:20", name: "Maya Chen", type: "Cardiology", color: "bg-sky-300" },
  {
    time: "10:45",
    name: "Eli Mensah",
    type: "Telehealth",
    color: "bg-violet-500",
  },
  { time: "12:10", name: "Ava Reed", type: "Lab review", color: "bg-cyan-500" },
];

export default function Home() {
  const typedElement = useRef<HTMLSpanElement>(null);
  const { theme, toggleTheme } = useAuthStore();

  useEffect(() => {
    // Initialize Typed.js
    const typed = new Typed(typedElement.current, {
      strings: ["made beautifully calm."],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });

    // Initialize ScrollReveal
    const sr = ScrollReveal({
      origin: "bottom",
      distance: "60px",
      duration: 1400,
      delay: 200,
      reset: false, // Set to true if you want animations to repeat on scroll up
    });

    sr.reveal(".sr-up");
    sr.reveal(".sr-delay-1", { delay: 400 });
    sr.reveal(".sr-delay-2", { delay: 600 });

    return () => typed.destroy();
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <section className="relative isolate px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 opacity-50 bg-[radial-gradient(circle_at_12%_8%,var(--lavender),transparent_30%),radial-gradient(circle_at_86%_14%,hsla(214,95%,90%,0.5),transparent_28%)]" />
        <div className="absolute left-1/2 top-10 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-white/55 blur-3xl dark:bg-indigo-300/10" />

        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-[2rem] border border-white/70 bg-white/62 px-4 shadow-[0_18px_70px_rgba(91,115,180,0.14)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-3"
            aria-label="MediCare home"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-indigo-200/50">
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-normal text-slate-900 dark:text-white">
              MediCare
            </span>
          </Link>
          <div className="hidden items-center gap-2 rounded-full bg-white/60 p-1 text-sm font-medium text-slate-500 shadow-inner shadow-slate-200/50 dark:bg-white/10 dark:text-slate-300 dark:shadow-none md:flex">
            {[
              { label: "Platform", href: "#services" },
              { label: "Documentation", href: "/documentation" },
              { label: "Guide", href: "/how-to-use" },
              { label: "OS", href: "/medicare-os" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className="rounded-full px-4 py-2 transition hover:bg-white hover:text-slate-950 hover:shadow-sm"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle isDark={theme === "dark"} onToggle={toggleTheme} />
            <Link
              to="/login"
              className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-5 text-sm font-semibold text-background shadow-lg transition hover:-translate-y-0.5"
            >
              Open app
            </Link>
          </div>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 pb-4 pt-16 lg:grid-cols-[0.98fr_1.02fr] lg:pt-20 sr-up">
          <div className="text-center lg:text-left sr-up">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/40 px-4 py-2 text-sm font-semibold text-accent shadow-sm backdrop-blur-xl lg:mx-0 sr-up">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              AI-powered hospital command center
            </div>
            <h1 className="mt-7 text-5xl font-black leading-[1.02] tracking-normal text-slate-950 sm:text-6xl lg:text-7xl sr-up">
              Healthcare
              <span className="block bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-300 bg-clip-text text-transparent min-h-[1.2em]">
                <span ref={typedElement} />
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 lg:mx-0 sr-delay-1">
              A premium mobile hospital management system for appointments,
              patients, billing, labs, prescriptions, telemedicine, analytics,
              and secure medical records.
            </p>

            <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-full border border-white/80 bg-white/72 p-2 shadow-[0_24px_80px_rgba(73,105,176,0.18)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40 lg:mx-0 sr-delay-2">
              <Search
                className="ml-4 h-5 w-5 shrink-0 text-slate-400"
                aria-hidden="true"
              />
              <input
                className="h-12 min-w-0 flex-1 bg-transparent text-base text-slate-800 outline-none placeholder:text-slate-400"
                placeholder="Search patient, doctor, lab report..."
                aria-label="Search healthcare records"
              />
              <button
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-sky-400 text-white shadow-lg shadow-cyan-200/40 transition hover:scale-105"
                aria-label="Open filters"
              >
                <Plus className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 sr-up">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <article
                    key={stat.label}
                    className="rounded-[2rem] border border-white/75 bg-white/68 p-4 text-left shadow-[0_18px_55px_rgba(84,105,160,0.12)] backdrop-blur-2xl transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30"
                  >
                    <div
                      className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.tint}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-2xl font-black tracking-normal text-slate-950 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-300">
                      {stat.label}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-indigo-500">
                      {stat.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[28rem] lg:max-w-[32rem] sr-delay-1 animate-float">
            <div className="absolute -left-10 top-16 z-20 hidden rounded-full border border-white/70 bg-white/70 p-2 shadow-2xl shadow-indigo-200/70 backdrop-blur-xl sm:flex">
              {["MC", "AR", "DN"].map((avatar, index) => (
                <span
                  key={avatar}
                  className="-ml-2 flex h-12 w-12 first:ml-0 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-sky-100 to-violet-100 text-sm font-black text-indigo-600"
                  style={{ transform: `translateY(${index === 1 ? -6 : 0}px)` }}
                >
                  {avatar}
                </span>
              ))}
            </div>
            <button
              className="absolute -right-4 top-28 z-20 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-sky-400 text-white shadow-[0_24px_50px_rgba(79,169,255,0.25)] transition hover:scale-105"
              aria-label="Start video consultation"
            >
              <Video className="h-7 w-7" aria-hidden="true" />
            </button>

            <PhoneShell />
          </div>
        </div>
      </section>

      <section id="services" className="px-4 py-16 sm:px-6 lg:px-8 sr-up">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase text-indigo-500">
                Service grid
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-normal text-slate-950 dark:text-white">
                Soft, focused clinical modules.
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-slate-500 dark:text-slate-300">
              Every workflow feels touchable, breathable, and ready for daily
              hospital operations.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="group rounded-[2rem] border border-white/80 bg-white/72 p-5 shadow-[0_20px_70px_rgba(80,104,160,0.12)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30 dark:hover:bg-white/15"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`flex h-13 w-13 items-center justify-center rounded-[1.35rem] p-3 ${service.accent}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <button
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition group-hover:bg-indigo-50 group-hover:text-indigo-500"
                      aria-label={`Save ${service.title}`}
                    >
                      <Star className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-normal text-slate-950 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-300">
                    {service.desc}
                  </p>
                  <div className="mt-5 flex items-center text-sm font-bold text-indigo-500">
                    Launch
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="documentation-preview"
        className="px-4 pb-24 pt-8 sm:px-6 lg:px-8 sr-up"
      >
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-white/80 bg-white/52 p-4 shadow-[0_30px_100px_rgba(80,104,160,0.16)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40 sm:p-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase text-indigo-500 tracking-widest">
                MediCare OS Documentation
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-normal text-slate-950 dark:text-white max-w-xl">
                Coordination, compliance, and care in one place.
              </h2>
            </div>
            <Link
              to="/documentation"
              className="flex items-center gap-2 rounded-full bg-indigo-400 px-6 py-4 text-sm font-black text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5"
            >
              View Documentation
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {screens.map((screen, index) => {
              const Icon = screen.icon;
              return (
                <article
                  key={screen.title}
                  className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/78 p-5 shadow-[0_18px_55px_rgba(79,99,150,0.11)] transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[3rem] bg-gradient-to-br from-sky-100 via-white to-violet-100" />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-background shadow-xl shadow-sky-300/40">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-black text-indigo-500">
                      {(index + 1).toString().padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-7 text-lg font-black tracking-normal text-slate-950 dark:text-white">
                    {screen.title}
                  </h3>
                  <p className="relative mt-2 text-sm font-medium text-slate-500">
                    {screen.metric}
                  </p>
                  <div className="relative mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-400"
                      style={{ width: `${58 + (index % 5) * 8}%` }}
                    />
                  </div>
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

function PhoneShell() {
  return (
    <div className="relative mx-auto rounded-[3.2rem] p-2 shadow-[0_45px_130px_rgba(31,45,95,0.32)]">
      <div className="absolute left-1/2 top-4 z-30 h-6 w-28 -translate-x-1/2 rounded-full bg-slate-200" />
      <div className="relative h-[43rem] overflow-hidden rounded-[2.55rem] bg-gradient-to-b from-background via-background/90 to-lavender/20 px-5 pb-5 pt-11">
        <div className="absolute -right-14 top-8 h-44 w-44 rounded-full bg-sky-200/60 blur-3xl" />
        <div className="absolute -left-16 top-40 h-52 w-52 rounded-full bg-violet-200/60 blur-3xl" />

        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-slate-400">
              Good morning
            </p>
            <h2 className="text-2xl font-black tracking-normal text-slate-950">
              Dr. Aurora
            </h2>
          </div>
          <button
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white bg-white/75 text-slate-700 shadow-lg shadow-slate-200/70 backdrop-blur-xl"
            aria-label="Open notifications"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-6 rounded-[2rem] bg-gradient-to-br from-cyan-300 via-primary to-violet-300 p-5 text-white shadow-[0_24px_70px_rgba(79,169,255,0.24)]">
          <div className="absolute right-5 top-5 rounded-full bg-white/14 px-3 py-1 text-xs font-bold backdrop-blur-xl">
            Live
          </div>
          <p className="text-sm font-semibold text-sky-100">Healthcare</p>
          <h3 className="mt-2 text-3xl font-black tracking-normal">
            98 patients under active care
          </h3>
          <div className="mt-5 grid grid-cols-3 gap-2">
            {["Triage", "Labs", "Billing"].map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-white/12 p-3 backdrop-blur-xl"
              >
                <p className="text-[11px] font-semibold text-white/65">
                  {item}
                </p>
                <p className="mt-1 text-lg font-black">
                  {item === "Triage" ? "8m" : item === "Labs" ? "94" : "$6k"}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-5 flex items-center gap-2 rounded-full border border-white/80 bg-white/78 p-2 shadow-xl shadow-slate-200/50 backdrop-blur-2xl">
          <Search className="ml-3 h-4 w-4 text-slate-400" aria-hidden="true" />
          <span className="flex-1 text-sm font-medium text-slate-400">
            Search care pathway
          </span>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-300 text-white"
            aria-label="Scan record"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-5 grid grid-cols-2 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-[1.65rem] bg-white/78 p-4 shadow-lg shadow-slate-200/60 backdrop-blur-xl"
              >
                <Icon className="h-5 w-5 text-indigo-500" aria-hidden="true" />
                <p className="mt-4 text-2xl font-black tracking-normal text-slate-950">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-slate-400">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="relative mt-5 rounded-[2rem] border border-white/80 bg-white/80 p-4 shadow-xl shadow-slate-200/60 backdrop-blur-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-black tracking-normal text-slate-950">
              Today
            </h3>
            <MessageCircle
              className="h-5 w-5 text-indigo-500"
              aria-hidden="true"
            />
          </div>
          <div className="space-y-3">
            {schedule.map((item) => (
              <div key={item.time} className="flex items-center gap-3">
                <span className={`h-3 w-3 rounded-full ${item.color}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black text-slate-900">
                    {item.name}
                  </p>
                  <p className="text-xs font-medium text-slate-400">
                    {item.type}
                  </p>
                </div>
                <span className="text-xs font-black text-slate-500">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-5 left-5 right-5 flex h-16 items-center justify-around rounded-full border border-white/80 bg-white/82 shadow-[0_18px_45px_rgba(71,85,140,0.18)] backdrop-blur-2xl">
          {[HomeIcon, CalendarCheck, Plus, FileHeart, UserRound].map(
            (Icon, index) => (
              <button
                key={index}
                className={`flex h-11 w-11 items-center justify-center rounded-full transition ${
                  index === 2
                    ? "bg-gradient-to-br from-cyan-400 to-sky-400 text-white shadow-lg shadow-cyan-200/50"
                    : "text-slate-400 hover:bg-slate-50 hover:text-sky-600"
                }`}
                aria-label={`Mobile navigation item ${index + 1}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
