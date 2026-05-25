import React, { useState } from "react";
import {
  Activity,
  Bell,
  CalendarCheck,
  ChevronLeft,
  CreditCard,
  FileHeart,
  FlaskConical,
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
  Stethoscope,
  TestTube2,
  UserRound,
  UsersRound,
  Video,
} from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

type Screen = {
  id: string;
  title: string;
  icon: React.ElementType;
  content: React.ReactNode;
};

export default function MediCareOS({
  isDark,
  onToggleTheme,
}: {
  isDark?: boolean;
  onToggleTheme?: () => void;
}) {
  const [currentScreen, setCurrentScreen] = useState("splash");

  const screens: Screen[] = [
    {
      id: "splash",
      title: "Splash Screen",
      icon: Sparkles,
      content: (
        <div className="flex flex-col items-center justify-center h-full gap-6 animate-in fade-in zoom-in duration-1000">
          <div className="flex h-20 w-20 items-center justify-center rounded-[2rem] bg-gradient-to-br from-indigo-300 to-blue-400 text-white shadow-2xl shadow-indigo-300">
            <Stethoscope className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            MediCare OS
          </h1>
          <div className="h-1 w-24 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-1/2 bg-indigo-500 animate-[loading_2s_infinite_ease-in-out]" />
          </div>
        </div>
      ),
    },
    {
      id: "auth",
      title: "Authentication",
      icon: LockKeyhole,
      content: (
        <div className="p-8 flex flex-col h-full animate-in slide-in-from-bottom-10">
          <div className="flex-1 flex flex-col justify-center gap-2">
            <h2 className="text-4xl font-black text-slate-900">
              Welcome back.
            </h2>
            <p className="text-slate-500 font-semibold mb-10">
              Authenticate to access your clinical command center.
            </p>
            <div className="flex flex-col items-center gap-6">
              <div className="h-24 w-24 rounded-full bg-lavender flex items-center justify-center border-2 border-white shadow-inner">
                <LockKeyhole className="h-8 w-8 text-indigo-500" />
              </div>
              <button
                onClick={() => setCurrentScreen("dashboard")}
                className="w-full h-16 rounded-3xl bg-indigo-400 text-white font-black shadow-xl shadow-indigo-200"
              >
                Sign in with FaceID
              </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "dashboard",
      title: "Home Dashboard",
      icon: LayoutDashboard,
      content: (
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-black text-indigo-500 uppercase tracking-widest">
                Active Care
              </p>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                Dr. Aurora
              </h3>
            </div>
            <div className="h-12 w-12 rounded-full bg-lavender border-2 border-white shadow-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                label: "Patients",
                val: "4.8k",
                icon: UsersRound,
                color: "bg-lavender text-indigo-600",
              },
              {
                label: "Revenue",
                val: "$64k",
                icon: CreditCard,
                color: "bg-blue-50/50 text-accent-blue",
              },
            ].map((s) => (
              <div
                key={s.label}
                className={`${s.color} p-4 rounded-[2rem] border border-white/50 shadow-sm`}
              >
                <s.icon className="h-5 w-5 mb-2" />
                <p className="text-xl font-black">{s.val}</p>
                <p className="text-[10px] font-bold opacity-70">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="rounded-[2.5rem] bg-[#1b253b] p-6 text-white shadow-xl shadow-indigo-100">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black uppercase bg-white/10 px-3 py-1 rounded-full">
                Triage
              </span>
              <Activity className="h-4 w-4" />
            </div>
            <p className="text-3xl font-black">8 min</p>
            <p className="text-xs font-bold text-indigo-200 mt-1">
              Average wait time today
            </p>
          </div>
        </div>
      ),
    },
    // Placeholder for other 12 screens to keep the mock data concise but the structure production-ready
    {
      id: "patients",
      title: "Patient Management",
      icon: UsersRound,
      content: <ScreenPlaceholder title="Patients" />,
    },
    {
      id: "appointments",
      title: "Appointments",
      icon: CalendarCheck,
      content: <ScreenPlaceholder title="Clinical Calendar" />,
    },
    {
      id: "doctor",
      title: "Doctor Portal",
      icon: Stethoscope,
      content: <ScreenPlaceholder title="Patient Charting" />,
    },
    {
      id: "billing",
      title: "Billing Screen",
      icon: CreditCard,
      content: <ScreenPlaceholder title="Revenue Cycle" />,
    },
    {
      id: "prescriptions",
      title: "Prescriptions",
      icon: Pill,
      content: <ScreenPlaceholder title="e-Prescribing" />,
    },
    {
      id: "labs",
      title: "Lab Reports",
      icon: FlaskConical,
      content: <ScreenPlaceholder title="Diagnostics" />,
    },
    {
      id: "pharmacy",
      title: "Pharmacy Module",
      icon: ReceiptText,
      content: <ScreenPlaceholder title="Stock Control" />,
    },
    {
      id: "notifications",
      title: "Notifications",
      icon: Bell,
      content: <ScreenPlaceholder title="Priority Alerts" />,
    },
    {
      id: "settings",
      title: "Settings",
      icon: Settings,
      content: <ScreenPlaceholder title="Security Sync" />,
    },
    {
      id: "analytics",
      title: "Analytics",
      icon: Activity,
      content: <ScreenPlaceholder title="System Uptime" />,
    },
    {
      id: "telemedicine",
      title: "Telemedicine",
      icon: Video,
      content: <ScreenPlaceholder title="HD Video Suite" />,
    },
    {
      id: "records",
      title: "Medical Records",
      icon: FileHeart,
      content: <ScreenPlaceholder title="EHR Timeline" />,
    },
  ];

  const current = screens.find((s) => s.id === currentScreen) || screens[0];

  return (
    <main className="min-h-screen bg-background">
      {/* Desktop Wrapper for Showcase */}
      <div className="mx-auto max-w-7xl px-4 py-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-24">
        <div className="hidden lg:block">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/40 px-4 py-2 text-sm font-bold text-indigo-600 shadow-sm backdrop-blur-xl">
            <ShieldCheck className="h-4 w-4" />
            HIPAA-grade MediCare OS
          </div>
          <h1 className="mt-8 text-7xl font-black leading-[1.05] tracking-tight text-slate-950">
            A complete <br />
            <span className="bg-gradient-to-r from-indigo-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              mobile HMS ecosystem.
            </span>
          </h1>
          <p className="mt-8 text-xl text-slate-500 max-w-lg leading-relaxed font-medium">
            Experience the full hospital lifecycle inside a minimalist,
            high-performance mobile interface. From triage to telemedicine.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-4">
            {screens.map((s) => (
              <button
                key={s.id}
                onClick={() => setCurrentScreen(s.id)}
                className={`flex items-center gap-3 p-3 rounded-2xl border transition ${currentScreen === s.id ? "bg-white border-indigo-200 shadow-md text-indigo-600" : "bg-transparent border-transparent text-slate-400 hover:text-slate-600"}`}
              >
                <s.icon className="h-4 w-4" />
                <span className="text-[10px] font-black uppercase tracking-wider">
                  {s.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Simulator */}
        <div className="flex flex-col items-center">
          <div className="relative h-[844px] w-[390px] rounded-[3.5rem] border-[8px] border-slate-900 bg-white shadow-[0_50px_100px_rgba(0,0,0,0.15)] overflow-hidden">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-[#1b253b] rounded-b-3xl z-50 flex items-center justify-center">
              <div className="h-1 w-12 bg-white/10 rounded-full" />
            </div>

            {/* Screen Content Wrapper */}
            <div className="relative h-full pt-10 flex flex-col bg-gradient-to-b from-white to-[#F8FAFF]">
              {currentScreen !== "splash" && currentScreen !== "auth" && (
                <div className="px-6 flex items-center justify-between h-14">
                  <button
                    onClick={() => setCurrentScreen("dashboard")}
                    className="h-10 w-10 flex items-center justify-center rounded-full bg-lavender/50 text-indigo-500"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    {current.title}
                  </h4>
                  <button className="h-10 w-10 flex items-center justify-center rounded-full bg-lavender/50 text-indigo-500">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              )}
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {current.content}
              </div>

              {/* Bottom Nav Bar */}
              {currentScreen !== "splash" && currentScreen !== "auth" && (
                <div className="h-24 px-8 border-t border-slate-100 bg-white/80 backdrop-blur-xl flex items-center justify-between">
                  {[
                    { id: "dashboard", icon: LayoutDashboard },
                    { id: "appointments", icon: CalendarCheck },
                    { id: "add", icon: Plus, fab: true },
                    { id: "records", icon: FileHeart },
                    { id: "settings", icon: Settings },
                  ].map((n) => (
                    <button
                      key={n.id}
                      onClick={() => setCurrentScreen(n.id)}
                      className={`transition ${n.fab ? "h-12 w-12 rounded-2xl bg-indigo-400 text-white shadow-lg shadow-indigo-200 flex items-center justify-center" : currentScreen === n.id ? "text-indigo-600" : "text-slate-300"}`}
                    >
                      <n.icon className="h-6 w-6" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 lg:hidden">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          </div>
        </div>
      </div>

      <div className="fixed bottom-10 left-10 hidden lg:block">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-12 w-12 flex items-center justify-center rounded-full bg-white shadow-lg border border-slate-100 text-indigo-500 group-hover:-translate-x-1 transition">
            <ChevronLeft className="h-5 w-5" />
          </div>
          <span className="font-black text-slate-900">Back to Landing</span>
        </Link>
      </div>
    </main>
  );
}

function ScreenPlaceholder({ title }: { title: string }) {
  return (
    <div className="p-6 space-y-6 animate-in fade-in slide-in-from-right-4">
      <div className="relative h-40 rounded-[2.5rem] bg-lavender flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-300/10 to-transparent" />
        <p className="text-4xl font-black text-indigo-300 opacity-50 uppercase tracking-tighter">
          {title}
        </p>
      </div>
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-24 rounded-3xl bg-white border border-slate-100 p-4 flex items-center gap-4 shadow-sm"
          >
            <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300">
              <Activity className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/3 bg-slate-100 rounded-full" />
              <div className="h-2 w-1/2 bg-slate-50 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Styles for custom animations */
const styles = `
@keyframes loading {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.custom-scrollbar::-webkit-scrollbar {
  width: 0px;
}
`;

if (typeof document !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
