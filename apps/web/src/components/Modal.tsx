import { ReactNode } from "react";
import { X } from "lucide-react";

export default function Modal({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#182136]/35 p-4 backdrop-blur-sm">
      <section className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-[0_30px_100px_rgba(20,30,70,0.28)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#182136]/90">
        <header className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black tracking-normal text-slate-950 dark:text-white">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}
