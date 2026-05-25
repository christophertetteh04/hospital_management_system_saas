import { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  icon?: LucideIcon;
}) {
  return (
    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
      {label}
      <span className="mt-2 flex items-center gap-3 rounded-full border border-white/80 bg-white/80 px-4 shadow-inner shadow-slate-100 dark:border-white/10 dark:bg-white/10 dark:shadow-none">
        {Icon && <Icon className="h-5 w-5 text-indigo-400" aria-hidden="true" />}
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-14 min-w-0 flex-1 bg-transparent py-4 text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
        />
      </span>
    </label>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-14 w-full rounded-full border border-white/80 bg-white/80 px-4 py-4 text-slate-900 outline-none shadow-inner shadow-slate-100 dark:border-white/10 dark:bg-white/10 dark:text-white dark:shadow-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function PrimaryButton({
  children,
  disabled,
}: {
  children: ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      disabled={disabled}
      className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 px-6 py-4 text-sm font-black text-white shadow-xl shadow-sky-300/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  );
}
