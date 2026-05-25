import { TrendingUp } from "lucide-react";

export default function StatsCard({
  label,
  value,
  detail,
  icon: Icon = TrendingUp,
}: {
  label: string;
  value: string | number;
  detail?: string;
  icon?: typeof TrendingUp;
}) {
  return (
    <article className="rounded-[2rem] border border-white/80 bg-white/72 p-5 shadow-[0_20px_70px_rgba(96,111,160,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-300">{label}</p>
          <p className="mt-3 text-3xl font-black tracking-normal text-slate-950 dark:text-white">
            {value}
          </p>
        </div>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-sky-100 to-violet-100 text-indigo-500 shadow-inner dark:from-white/15 dark:to-white/5">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      </div>
      {detail && <p className="mt-4 text-xs font-black text-indigo-500">{detail}</p>}
    </article>
  );
}
