import { Link } from "react-router-dom";
import { HeartPulse, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

const footerLinks = [
  { label: "Platform", href: "/" },
  { label: "How to use", href: "/how-to-use" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/58 px-4 py-10 text-slate-600 backdrop-blur-2xl dark:border-white/10 dark:bg-[#182136]/70 dark:text-slate-300 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-indigo-400 text-white shadow-lg shadow-sky-300/30">
              <HeartPulse className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-black tracking-normal text-slate-950 dark:text-white">
              MediCare
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6">
            A calm, premium hospital management interface for appointments,
            records, telemedicine, billing, pharmacy, laboratory, and analytics.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-black uppercase text-slate-950 dark:text-white">
            Navigate
          </h2>
          <div className="mt-4 grid gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-semibold transition hover:text-indigo-500"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        <div>
          <h2 className="text-sm font-black uppercase text-slate-950 dark:text-white">
            Contact
          </h2>
          <div className="mt-4 grid gap-3 text-sm font-medium">
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              +1 (555) 018-2048
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              care@medicare.app
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              Digital hospital operations
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-3 border-t border-slate-200/70 pt-6 text-xs font-semibold text-slate-500 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright 2026 MediCare. All rights reserved.</p>
        <p className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-indigo-500" aria-hidden="true" />
          Secure healthcare SaaS experience
        </p>
      </div>
    </footer>
  );
}
