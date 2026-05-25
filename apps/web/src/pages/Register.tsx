import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Building2, HeartPulse, Mail, Phone, UserRound } from "lucide-react";
import { toast } from "sonner";
import Footer from "../components/Footer";
import ThemeToggle from "../components/ThemeToggle";
import { authApi } from "../lib/api/medical";

type RegisterProps = {
  isDark?: boolean;
  onToggleTheme?: () => void;
};

export default function Register({ isDark, onToggleTheme }: RegisterProps) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    organization: "",
  });
  const registerMutation = useMutation({
    mutationFn: () => authApi.register(form),
    onSuccess: () => {
      toast.success("Account created");
      navigate("/login");
    },
    onError: () => toast.error("Could not create account"),
  });

  return (
    <main className="min-h-screen bg-[#f7f9ff] text-slate-950 dark:bg-[#182136] dark:text-white">
      <section className="relative isolate overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_10%,rgba(190,206,255,0.9),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(207,243,255,0.9),transparent_28%),linear-gradient(180deg,#ffffff_0%,#f5f7ff_56%,#eef5ff_100%)] dark:bg-[radial-gradient(circle_at_12%_10%,rgba(139,130,246,0.26),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(82,181,255,0.18),transparent_28%),linear-gradient(180deg,#151d31_0%,#182136_62%,#202940_100%)]" />

        <nav className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-indigo-400 text-white shadow-lg shadow-sky-300/40">
              <HeartPulse className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-black">MediCare</span>
          </Link>
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </nav>

        <div className="mx-auto grid max-w-6xl items-center gap-10 py-14 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="inline-flex rounded-full border border-white/70 bg-white/64 px-4 py-2 text-sm font-bold text-indigo-600 shadow-lg shadow-indigo-100/60 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">
              Start your hospital workspace
            </p>
            <h1 className="mt-7 text-5xl font-black leading-[1.03] tracking-normal sm:text-6xl">
              Build a premium digital care platform in minutes.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Create an organization profile for doctors, admins, billing teams,
              pharmacy, laboratory, and patient operations.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {["15 mobile screens", "AI-ready workflows", "Secure records"].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-white/80 bg-white/68 p-4 text-sm font-black text-slate-700 shadow-lg shadow-slate-200/50 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-white dark:shadow-indigo-950/30"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <form
            className="rounded-[2.5rem] border border-white/80 bg-white/72 p-6 shadow-[0_30px_100px_rgba(80,104,160,0.18)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40 sm:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              registerMutation.mutate();
            }}
          >
            <h2 className="text-4xl font-black tracking-normal">Create account</h2>
            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-300">
              Register your care team and begin setup.
            </p>

            <div className="mt-7 grid gap-5">
              <Field icon={UserRound} label="First name" placeholder="Aurora" value={form.firstName} onChange={(firstName) => setForm((prev) => ({ ...prev, firstName }))} />
              <Field icon={UserRound} label="Last name" placeholder="Mills" value={form.lastName} onChange={(lastName) => setForm((prev) => ({ ...prev, lastName }))} />
              <Field icon={Mail} label="Work email" placeholder="admin@hospital.com" type="email" value={form.email} onChange={(email) => setForm((prev) => ({ ...prev, email }))} />
              <Field icon={Phone} label="Phone number" placeholder="+1 (555) 018-2048" value={form.phone} onChange={(phone) => setForm((prev) => ({ ...prev, phone }))} />
              <Field icon={Building2} label="Organization" placeholder="City General Hospital" value={form.organization} onChange={(organization) => setForm((prev) => ({ ...prev, organization }))} />
            </div>

            <button
              disabled={registerMutation.isPending}
              className="mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 text-base font-black text-white shadow-xl shadow-sky-300/40 transition hover:-translate-y-0.5 disabled:opacity-60"
            >
              Register
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="mt-6 text-center text-sm font-medium text-slate-500 dark:text-slate-300">
              Already have access?{" "}
              <Link to="/login" className="font-black text-indigo-500">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}

type FieldProps = {
  icon: typeof UserRound;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
};

function Field({ icon: Icon, label, placeholder, value, onChange, type = "text" }: FieldProps) {
  return (
    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
      {label}
      <span className="mt-2 flex items-center gap-3 rounded-full border border-white/80 bg-white/80 px-4 shadow-inner shadow-slate-100 dark:border-white/10 dark:bg-white/10 dark:shadow-none">
        <Icon className="h-5 w-5 text-slate-400" aria-hidden="true" />
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-14 min-w-0 flex-1 bg-transparent text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
        />
      </span>
    </label>
  );
}
