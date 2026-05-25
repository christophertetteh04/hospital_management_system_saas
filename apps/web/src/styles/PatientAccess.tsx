import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  CalendarCheck,
  FileText,
  LockKeyhole,
  MessageSquare,
} from "lucide-react";
import api from "@/lib/api/client";
import { useAuthStore } from "@/lib/store/auth.store";

type PatientProfile = {
  id: string;
  firstName?: string;
  lastName?: string;
  user?: {
    firstName?: string;
    lastName?: string;
  };
};

type Appointment = {
  id: string;
  date?: string;
  scheduledDateTime?: string;
  type?: string;
  status?: string;
  provider?: string;
  doctor?: {
    user?: {
      firstName?: string;
      lastName?: string;
    };
  };
};

const accessItems = [
  { icon: CalendarCheck, label: "Appointments" },
  { icon: FileText, label: "Lab reports" },
  { icon: MessageSquare, label: "Messages" },
  { icon: LockKeyhole, label: "Secure records" },
];

export default function PatientAccess() {
  const { user, isAuthenticated } = useAuthStore();
  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [nextAppointment, setNextAppointment] = useState<Appointment | null>(
    null,
  );
  const [loading, setLoading] = useState(false);

  const isPatient = user?.role === "PATIENT";
  const signedIn = isAuthenticated();

  useEffect(() => {
    if (!signedIn || !isPatient) return;

    const loadPatientSnapshot = async () => {
      try {
        setLoading(true);
        const profileRes = await api.get("/patients/me");
        setProfile(profileRes.data);

        const appointmentsRes = await api.get("/appointments", {
          params: { patientId: profileRes.data.id },
        });
        const upcoming = appointmentsRes.data
          .filter((appointment: Appointment) => {
            const date = appointment.scheduledDateTime ?? appointment.date;
            return date ? new Date(date).getTime() >= Date.now() : false;
          })
          .sort((a: Appointment, b: Appointment) => {
            const aDate = new Date(
              a.scheduledDateTime ?? a.date ?? 0,
            ).getTime();
            const bDate = new Date(
              b.scheduledDateTime ?? b.date ?? 0,
            ).getTime();
            return aDate - bDate;
          });

        setNextAppointment(upcoming[0] ?? null);
      } catch {
        setProfile(null);
        setNextAppointment(null);
      } finally {
        setLoading(false);
      }
    };

    loadPatientSnapshot();
  }, [signedIn, isPatient]);

  const patientName = useMemo(() => {
    const first =
      profile?.firstName ?? profile?.user?.firstName ?? user?.firstName;
    return first ? `Welcome back, ${first}` : "Welcome back";
  }, [profile, user?.firstName]);

  const appointmentDate =
    nextAppointment?.scheduledDateTime ?? nextAppointment?.date;
  const doctorName = nextAppointment?.doctor?.user?.lastName
    ? `Dr. ${nextAppointment.doctor.user.lastName ?? nextAppointment.doctor.user.firstName}`
    : nextAppointment?.provider;

  return (
    <section className="bg-white py-16 dark:bg-[#182136]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-2xl border border-slate-200 bg-[#182136] p-6 text-white shadow-xl dark:bg-[#1b253b] md:grid-cols-[1.1fr_0.9fr] md:p-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-normal text-indigo-300">
              Connected care
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {signedIn && isPatient
                ? patientName
                : "One secure portal for every care touchpoint."}
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              {signedIn && isPatient
                ? "Your portal connects appointments, prescriptions, lab reports, bills, and messages using the existing authenticated hospital API."
                : "Sign in to manage appointments, view labs, request refills, pay bills, and message your care team with the same account used across MediCore."}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {accessItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-3 text-sm font-semibold text-slate-100 transition-colors hover:bg-white/10"
                  >
                    <Icon
                      className="h-4 w-4 text-indigo-300"
                      aria-hidden="true"
                    />
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white p-6 text-slate-950 shadow-sm dark:bg-[#182136] dark:text-white">
            {signedIn && isPatient ? (
              <>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  Next appointment
                </p>
                {loading ? (
                  <div
                    className="mt-4 animate-pulse space-y-3"
                    aria-busy="true"
                    aria-label="Loading appointment details"
                  >
                    <div className="h-8 w-3/4 rounded bg-slate-100 dark:bg-[#24304a]" />
                    <div className="h-4 w-1/2 rounded bg-slate-100 dark:bg-[#24304a]" />
                  </div>
                ) : appointmentDate ? (
                  <div className="mt-4">
                    <p className="text-2xl font-extrabold">
                      {new Intl.DateTimeFormat("en", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }).format(new Date(appointmentDate))}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {doctorName ?? "Care team"} ·{" "}
                      {nextAppointment?.status ?? "Scheduled"}
                    </p>
                  </div>
                ) : (
                  <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    No upcoming appointment found. You can book a new visit from
                    your patient portal.
                  </p>
                )}
                <Link
                  to="/patient/portal"
                  aria-label="Access your patient dashboard"
                  className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-indigo-400 px-4 py-2 font-bold text-white transition-all hover:bg-indigo-500 focus:ring-4 focus:ring-indigo-500/50 dark:bg-indigo-300 dark:text-slate-950"
                >
                  Open patient portal
                </Link>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  Portal access
                </p>
                <p className="mt-4 text-2xl font-extrabold">
                  Secure sign-in required
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Authentication protects clinical data and unlocks API-backed
                  appointments, messages, labs, prescriptions, and billing.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <Link
                    to="/login"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-indigo-400 px-4 py-2 font-bold text-white hover:bg-indigo-500 dark:bg-indigo-300 dark:text-slate-950"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-slate-300 px-4 py-2 font-bold text-slate-950 hover:bg-slate-50 dark:border-slate-700 dark:text-white dark:hover:bg-[#24304a]"
                  >
                    Register
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
