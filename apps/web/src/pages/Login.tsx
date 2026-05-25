import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { ArrowRight, HeartPulse, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";
import { authApi } from "../lib/api/medical";
import { useAuthStore } from "../lib/store/auth.store";
import type { Role } from "../types/medical";

type LoginProps = {
  isDark?: boolean;
  onToggleTheme?: () => void;
};

export default function Login({ isDark, onToggleTheme }: LoginProps) {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });
  const dashboardByRole: Record<Role, string> = {
    PATIENT: "/patient",
    DOCTOR: "/doctor",
    ADMIN: "/admin",
  };
  const loginMutation = useMutation({
    mutationFn: () => authApi.login(form),
    onSuccess: ({ user, token }) => {
      setAuth(user, token);
      toast.success("Signed in");
      navigate(dashboardByRole[user.role] || "/");
    },
    onError: () => toast.error("Could not sign in"),
  });

  return (
    <main className="min-h-screen bg-[#f7f9ff] text-slate-950 dark:bg-[#182136] dark:text-white">
      <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,rgba(190,206,255,0.9),transparent_30%),radial-gradient(circle_at_86%_18%,rgba(207,243,255,0.9),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f5f7ff_56%,#eef5ff_100%)] dark:bg-[radial-gradient(circle_at_18%_12%,rgba(139,130,246,0.26),transparent_30%),radial-gradient(circle_at_86%_18%,rgba(82,181,255,0.18),transparent_28%),linear-gradient(180deg,#151d31_0%,#182136_62%,#202940_100%)]" />

        <div className="absolute right-5 top-5">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>

        <div className="grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="hidden lg:block">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-indigo-400 text-white shadow-lg shadow-sky-300/40">
                <HeartPulse className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-xl font-black">MediCare</span>
            </Link>
            <h1 className="mt-10 text-6xl font-black leading-[1.03] tracking-normal">
              Welcome back to calmer hospital operations.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-300">
              Sign in to manage appointments, patient records, lab reports,
              billing, prescriptions, and virtual care from one polished
              workspace.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/64 px-5 py-3 text-sm font-bold text-indigo-600 shadow-xl shadow-indigo-100/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              Secure clinical access
            </div>
          </div>

          <form
            className="rounded-[2.5rem] border border-white/80 bg-white/72 p-6 shadow-[0_30px_100px_rgba(80,104,160,0.18)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40 sm:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              loginMutation.mutate();
            }}
          >
            <div className="mb-8 text-center lg:text-left">
              <Link to="/" className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-indigo-400 text-white shadow-lg shadow-sky-300/40 lg:mx-0">
                <HeartPulse className="h-6 w-6" aria-hidden="true" />
              </Link>
              <h2 className="text-4xl font-black tracking-normal">Sign in</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-300">
                Access your premium healthcare dashboard.
              </p>
            </div>

            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
              Email address
              <span className="mt-2 flex items-center gap-3 rounded-full border border-white/80 bg-white/80 px-4 shadow-inner shadow-slate-100 dark:border-white/10 dark:bg-white/10 dark:shadow-none">
                <Mail className="h-5 w-5 text-slate-400" aria-hidden="true" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                  placeholder="doctor@hospital.com"
                  className="h-14 min-w-0 flex-1 bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                />
              </span>
            </label>

            <label className="mt-5 block text-sm font-bold text-slate-700 dark:text-slate-200">
              Password
              <span className="mt-2 flex items-center gap-3 rounded-full border border-white/80 bg-white/80 px-4 shadow-inner shadow-slate-100 dark:border-white/10 dark:bg-white/10 dark:shadow-none">
                <LockKeyhole className="h-5 w-5 text-slate-400" aria-hidden="true" />
                <input
                  type="password"
                  value={form.password}
                  onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                  placeholder="Enter password"
                  className="h-14 min-w-0 flex-1 bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
                />
              </span>
            </label>

            <div className="mt-5 flex items-center justify-between text-sm font-semibold">
              <label className="flex items-center gap-2 text-slate-500 dark:text-slate-300">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-indigo-500" />
                Remember me
              </label>
              <a href="#" className="text-indigo-500">Forgot password?</a>
            </div>

            <button
              disabled={loginMutation.isPending}
              className="mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 text-base font-black text-white shadow-xl shadow-sky-300/40 transition hover:-translate-y-0.5 disabled:opacity-60"
            >
              Sign in
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="mt-6 text-center text-sm font-medium text-slate-500 dark:text-slate-300">
              New to MediCare?{" "}
              <Link to="/register" className="font-black text-indigo-500">
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}
