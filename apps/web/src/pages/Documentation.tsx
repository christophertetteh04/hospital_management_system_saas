import React, { useEffect } from "react";
import {
  BookOpen,
  Code2,
  Cpu,
  FileCheck,
  Heart,
  Layout,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
  ChevronLeft,
  CheckCircle2,
  DollarSign,
  BarChart3,
} from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "scrollreveal";
import ThemeToggle from "../components/ThemeToggle";
import Footer from "../components/Footer";

export default function Documentation({
  isDark,
  onToggleTheme,
}: {
  isDark?: boolean;
  onToggleTheme?: () => void;
}) {
  useEffect(() => {
    const sr = ScrollReveal({
      origin: "bottom",
      distance: "40px",
      duration: 1000,
      delay: 100,
      reset: false,
    });

    sr.reveal(".sr-up");
    sr.reveal(".sr-delay-1", { delay: 300 });
    sr.reveal(".sr-delay-2", { delay: 500 });
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      {/* Documentation Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-xl border-b border-white/40">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 flex items-center justify-center rounded-full bg-lavender text-indigo-600 transition group-hover:-translate-x-1">
              <ChevronLeft className="h-5 w-5" />
            </div>
            <span className="text-sm font-black text-slate-900">
              MediCare Dashboard
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <Link
              to="/register"
              className="text-xs font-black uppercase tracking-widest text-indigo-600 px-6 py-3 rounded-full bg-white shadow-sm border border-indigo-100"
            >
              Request Demo
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 text-center">
        <div className="mx-auto max-w-4xl">
          <div className="sr-up inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-xs font-black text-indigo-500 uppercase tracking-widest mb-8">
            <Sparkles className="h-4 w-4" />
            Core Purpose
          </div>
          <h1 className="sr-up text-6xl font-black tracking-tight text-slate-950 mb-8 sm:text-7xl leading-[1.1]">
            Reimagining the clinical <br />
            <span className="bg-gradient-to-r from-indigo-300 to-blue-400 bg-clip-text text-transparent">
              command center.
            </span>
          </h1>
          <p className="sr-delay-1 text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
            MediCare OS is a high-performance hospital management ecosystem
            designed to reduce staff burnout and accelerate patient care through
            intelligent coordination and minimalist design.
          </p>
        </div>
      </section>

      {/* Implementation & Tech Section */}
      <section className="py-20 px-6 bg-[#F8FAFF]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="sr-up">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-indigo-400 text-white shadow-xl shadow-indigo-200 mb-8">
                <Code2 className="h-7 w-7" />
              </div>
              <h2 className="text-4xl font-black text-slate-950 mb-6 tracking-tight">
                Technical Implementation
              </h2>
              <p className="text-slate-500 font-medium leading-relaxed mb-8">
                Built on a ultra-fast SPA architecture using Vite 5 and React
                18, ensuring sub-100ms HMR and instant page transitions.
              </p>
              <ul className="grid grid-cols-2 gap-4">
                {[
                  { label: "Vite + Rollup", icon: Zap },
                  { label: "Zustand State", icon: Layout },
                  { label: "Socket.IO Sync", icon: Rocket },
                  { label: "Prisma/NestJS", icon: Cpu },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 font-bold text-sm text-slate-800 shadow-sm"
                  >
                    <item.icon className="h-4 w-4 text-indigo-500" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="sr-delay-1 rounded-[3rem] border border-white/80 bg-white/60 p-10 backdrop-blur-xl shadow-2xl shadow-indigo-100">
              <h3 className="text-2xl font-black mb-6">
                HIPAA Compliance Stack
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Security is integrated into every layer of the MediCare OS. Data
                is encrypted at rest and in transit using industry-standard
                protocols.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <ShieldCheck className="h-6 w-6 text-sky-500" />
                  <span className="text-xs font-black uppercase text-slate-900 tracking-wider">
                    End-to-End Encryption
                  </span>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <FileCheck className="h-6 w-6 text-indigo-500" />
                  <span className="text-xs font-black uppercase text-slate-900 tracking-wider">
                    Automated Clinical Audits
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16 sr-up">
            <h2 className="text-5xl font-black tracking-tight text-slate-950 mb-4">
              Facility Tiers
            </h2>
            <p className="text-slate-500 font-semibold">
              Scaling healthcare management for any facility size.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Specialty Clinic",
                price: "$99",
                features: [
                  "Up to 10 Doctors",
                  "Standard Triage",
                  "Basic Billing",
                ],
              },
              {
                title: "General Hospital",
                price: "$499",
                features: [
                  "Unlimited Users",
                  "AI Care Pathway",
                  "Full Lab Suite",
                  "24/7 Support",
                ],
                featured: true,
              },
              {
                title: "Enterprise",
                price: "Custom",
                features: [
                  "Multi-campus Sync",
                  "On-Prem Options",
                  "Legacy Integration",
                ],
              },
            ].map((tier, i) => (
              <div
                key={tier.title}
                className={`sr-up sr-delay-${i} p-10 rounded-[2.5rem] border ${tier.featured ? "bg-indigo-400 border-indigo-300 shadow-2xl shadow-indigo-300 text-white" : "bg-white border-slate-100 text-slate-950"}`}
              >
                <p className="text-xs font-black uppercase tracking-widest mb-2 opacity-60">
                  {tier.title}
                </p>
                <div className="flex items-baseline gap-1 mb-10">
                  <span className="text-5xl font-black tracking-tighter">
                    {tier.price}
                  </span>
                  <span className="text-sm font-bold opacity-60">/mo</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-sm font-bold"
                    >
                      <CheckCircle2
                        className={`h-5 w-5 ${tier.featured ? "text-indigo-300" : "text-indigo-600"}`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-4 rounded-2xl font-black transition ${tier.featured ? "bg-white text-indigo-600" : "bg-[#182136] text-white hover:bg-[#24304a]"}`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MediCare Section */}
      <section className="py-24 px-6 bg-lavender/30">
        <div className="mx-auto max-w-5xl text-center sr-up">
          <h2 className="text-4xl font-black mb-12 tracking-tight">
            Why facilities choose MediCare OS
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Patient Flow",
                icon: BarChart3,
                desc: "Reduce wait times by 40% using our rapid triage board.",
              },
              {
                title: "Revenue Cycle",
                icon: DollarSign,
                desc: "Automated billing ensures 98% claim acceptance.",
              },
              {
                title: "Provider Satisfaction",
                icon: Heart,
                desc: "Minimalist UI reduces digital charting fatigue.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-[2rem] bg-white border border-white/80 shadow-sm"
              >
                <item.icon className="h-8 w-8 text-indigo-500 mx-auto mb-6" />
                <h4 className="font-black text-lg mb-4 leading-tight">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
