import { Menu, LogOut, X, Stethoscope } from "lucide-react";
import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../lib/store/auth.store";

export type DashboardMenuItem = {
  id: string;
  label: string;
  icon: typeof Stethoscope;
};

export default function DashboardLayout({
  title,
  subtitle,
  items,
  active,
  onSelect,
  children,
}: {
  title: string;
  subtitle: string;
  items: DashboardMenuItem[];
  active: string;
  onSelect: (id: string) => void;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const sidebar = (
    <aside className="flex h-full flex-col rounded-[2rem] border border-white/80 bg-white/70 p-4 shadow-[0_24px_80px_rgba(96,111,160,0.14)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40">
      <Link to="/" className="mb-8 flex items-center gap-3 px-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-400 text-white shadow-lg shadow-sky-300/30">
          <Stethoscope className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-lg font-black text-slate-950 dark:text-white">MediCare</span>
      </Link>

      <nav className="grid gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                onSelect(item.id);
                setOpen(false);
              }}
              className={`flex min-h-12 items-center gap-3 rounded-full px-4 text-left text-sm font-bold transition ${
                isActive
                  ? "bg-gradient-to-r from-sky-400 to-indigo-400 text-white shadow-lg shadow-sky-300/30"
                  : "text-slate-500 hover:bg-white hover:text-indigo-500 dark:text-slate-300 dark:hover:bg-white/10"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[1.5rem] bg-white/62 p-4 text-sm dark:bg-white/10">
        <p className="font-black text-slate-950 dark:text-white">
          {user?.firstName} {user?.lastName}
        </p>
        <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-300">
          {user?.role || "Clinical user"}
        </p>
        <button
          onClick={handleLogout}
          className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#182136] text-sm font-bold text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_12%_8%,rgba(206,214,255,0.82),transparent_28%),radial-gradient(circle_at_88%_10%,rgba(213,241,255,0.9),transparent_30%),linear-gradient(180deg,#ffffff_0%,#f6f8ff_54%,#eef5ff_100%)] p-4 text-slate-950 dark:bg-[radial-gradient(circle_at_12%_8%,rgba(99,102,241,0.22),transparent_28%),radial-gradient(circle_at_88%_10%,rgba(56,189,248,0.16),transparent_30%),linear-gradient(180deg,#151d31_0%,#202940_62%,#202940_100%)] dark:text-white sm:p-6">
      <div className="mx-auto grid max-w-[96rem] gap-5 lg:grid-cols-[18rem_1fr]">
        <div className="hidden lg:block lg:min-h-[calc(100vh-3rem)]">{sidebar}</div>

        {open && (
          <div className="fixed inset-0 z-50 bg-[#182136]/35 p-4 backdrop-blur-sm lg:hidden">
            <div className="mb-3 flex justify-end">
              <button
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="h-[calc(100vh-5rem)]">{sidebar}</div>
          </div>
        )}

        <section>
          <header className="mb-5 flex items-center justify-between gap-4 rounded-[2rem] border border-white/80 bg-white/64 p-4 shadow-[0_20px_70px_rgba(96,111,160,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/40">
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-xs font-black uppercase text-indigo-500">
                {location.pathname}
              </p>
              <h1 className="mt-1 text-2xl font-black tracking-normal sm:text-3xl">
                {title}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-300">
                {subtitle}
              </p>
            </div>
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}
