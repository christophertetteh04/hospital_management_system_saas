import { CalendarCheck, Clock, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import type { Appointment } from "../../types/medical";

export default function AppointmentCard({
  appointment,
  actions,
}: {
  appointment: Appointment;
  actions?: ReactNode;
}) {
  const date = new Date(appointment.scheduledDateTime);

  return (
    <article className="rounded-[1.75rem] border border-white/80 bg-white/72 p-5 shadow-[0_18px_55px_rgba(96,111,160,0.1)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-100 to-violet-100 text-indigo-500 dark:from-white/15 dark:to-white/5">
          <CalendarCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-black text-slate-950 dark:text-white">{appointment.type}</h3>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-black text-indigo-500 dark:bg-white/10">
              {appointment.status}
            </span>
          </div>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
            <Clock className="h-4 w-4" />
            {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
            <UserRound className="h-4 w-4" />
            {appointment.doctorName || appointment.patientName || "Care team"}
          </p>
          {appointment.reason && (
            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-300">
              {appointment.reason}
            </p>
          )}
          {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
        </div>
      </div>
    </article>
  );
}
