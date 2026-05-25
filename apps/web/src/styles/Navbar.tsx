import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Stethoscope, Sun, UserRound, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAuthStore } from "@/lib/store/auth.store";

const portalByRole: Record<string, string> = {
  ADMIN: "/admin",
  DOCTOR: "/doctor/portal",
  PATIENT: "/patient/portal",
};

export default function Navbar() {
  const { pathname } = useLocation();
  const { user, isAuthenticated } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  // CHANGED: Use a shared theme state or detect from DOM to avoid reset conflicts
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  const portalHref = useMemo(() => {
    if (!isAuthenticated() || !user?.role) return "/login";
    return portalByRole[user.role] ?? "/login";
  }, [isAuthenticated, user?.role]);

  const portalLabel = isAuthenticated() ? "My portal" : "Patient portal";

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    document.documentElement.classList.toggle("dark", newDark);
    localStorage.setItem("theme", newDark ? "dark" : "light");
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#services", label: "Services" },
    { href: "/#doctors", label: "Doctors" },
    { href: "/#news", label: "News" },
    { href: "/#contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <div className="glass-morphism rounded-pill h-[72px] w-full max-w-7xl px-8 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-md text-slate-950 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:text-white dark:focus:ring-offset-slate-950"
          aria-label="City General Hospital home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-400 text-white shadow-lg shadow-indigo-200">
            <Stethoscope className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-extrabold tracking-normal">
            City General{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              Hospital
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex bg-white/40 dark:bg-[#1b253b]/40 p-1.5 rounded-full backdrop-blur-md border border-white/20"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const isActive = link.href === "/" && pathname === "/";
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition hover:text-indigo-600 focus:outline-none ${
                  isActive
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-700 dark:text-slate-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-[#24304a]"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
          <Link
            to={portalHref}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-indigo-400 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:bg-indigo-300 dark:text-slate-950 dark:hover:bg-indigo-200"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
            {portalLabel}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:text-slate-100 md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl dark:bg-[#182136] md:hidden"
        >
          <nav className="grid gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-3 text-base font-semibold text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-[#24304a]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-[auto_1fr] gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200"
                aria-label={
                  isDark ? "Switch to light mode" : "Switch to dark mode"
                }
              >
                {isDark ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </button>
              <Link
                href={portalHref}
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-indigo-400 px-4 py-2 font-semibold text-white dark:bg-indigo-300 dark:text-slate-950"
              >
                <UserRound className="h-4 w-4" aria-hidden="true" />
                {portalLabel}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
