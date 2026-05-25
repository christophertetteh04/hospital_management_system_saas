import { Moon, Sun } from "lucide-react";
import { useAuthStore } from "../lib/store/auth.store";

type ThemeToggleProps = {
  isDark?: boolean;
  onToggle?: () => void;
};

export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  const { theme, toggleTheme } = useAuthStore();
  const dark = isDark ?? theme === "dark";
  const handleToggle = onToggle ?? toggleTheme;

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/80 text-foreground shadow-lg shadow-slate-200/60 backdrop-blur-2xl transition hover:-translate-y-0.5 hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#f7fbff] dark:shadow-indigo-950/20"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
