import { useEffect, useState } from "react";
import { useAuthStore } from "@/lib/store/auth.store";
import api from "@/lib/api/client";
import { CalendarCheck, Clock, User, PlusCircle, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { format, isPast, isFuture } from "date-fns";
import { toast } from "sonner";

// Define types for better type safety and readability
interface Doctor {
  id: string;
  user: {
    firstName: string;
    lastName: string;
  };
  specialty: string;
}

interface Appointment {
  id: string;
  scheduledDateTime: string; // ISO string
  type: string; // e.g., "Consultation", "Follow-up"
  status: "Scheduled" | "Completed" | "Cancelled" | "Rescheduled";
  provider?: string; // Fallback if doctor object is not available
  doctor?: Doctor;
  location?: string;
  notes?: string;
}

export default function PatientAppointmentsPage() {
  const { user, isAuthenticated } = useAuthStore();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated() || user?.role !== "PATIENT") {
      setError("You are not authorized to view this page.");
      setLoading(false);
      return;
    }

    const fetchAppointments = async () => {
      try {
        setLoading(true);
        setError(null);
        // Assuming the API endpoint for appointments is /patients/me/appointments
        // This endpoint should return appointments for the authenticated patient.
        const response = await api.get<Appointment[]>(
          "/patients/me/appointments",
        );
        setAppointments(response.data);
      } catch (err) {
        console.error("Failed to fetch appointments:", err);
        setError("Failed to load appointments. Please try again later.");
        toast.error("Failed to load appointments.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [isAuthenticated, user?.role]);

  const upcomingAppointments = appointments
    .filter(
      (app) =>
        isFuture(new Date(app.scheduledDateTime)) && app.status === "Scheduled",
    )
    .sort(
      (a, b) =>
        new Date(a.scheduledDateTime).getTime() -
        new Date(b.scheduledDateTime).getTime(),
    );

  const pastAppointments = appointments
    .filter(
      (app) =>
        isPast(new Date(app.scheduledDateTime)) || app.status !== "Scheduled",
    )
    .sort(
      (a, b) =>
        new Date(b.scheduledDateTime).getTime() -
        new Date(a.scheduledDateTime).getTime(),
    ); // Most recent first

  const handleAction = (action: string, appointmentId: string) => {
    // Implement logic for rescheduling, cancelling, viewing details
    // This would typically involve API calls and state updates
    toast.info(`${action} appointment ${appointmentId}`);
    console.log(`${action} appointment ${appointmentId}`);
  };

  if (loading) {
    return (
      <div
        className="min-h-screen bg-slate-50 p-4 dark:bg-[#182136] lg:p-8 flex items-center justify-center"
        aria-live="polite"
        aria-busy="true"
      >
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-indigo-600" />
          <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">
            Loading your appointments...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="min-h-screen bg-slate-50 p-4 dark:bg-[#182136] lg:p-8 flex items-center justify-center"
        aria-live="assertive"
      >
        <div className="text-center p-6 rounded-lg border border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
          <p className="text-lg font-semibold text-red-800 dark:text-red-300">
            {error}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 inline-flex items-center justify-center rounded-md bg-rose-400 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-300"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 dark:bg-[#182136] lg:p-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Your Appointments
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Manage your upcoming and past medical visits.
            </p>
          </div>
          <Link
            to="/patient/book-appointment" // Assuming a separate booking page
            className="mt-4 sm:mt-0 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-indigo-400 px-6 py-3 font-bold text-white transition-all hover:bg-indigo-500 focus:ring-4 focus:ring-indigo-500/50 dark:bg-indigo-300 dark:text-slate-950"
            aria-label="Book a new appointment"
          >
            <PlusCircle className="h-5 w-5" aria-hidden="true" />
            Book New Appointment
          </Link>
        </header>

        {appointments.length === 0 ? (
          <div className="text-center p-10 rounded-2xl border border-slate-200 bg-white shadow-sm dark:bg-[#1b253b]">
            <CalendarCheck className="mx-auto h-12 w-12 text-indigo-600 dark:text-indigo-400" />
            <p className="mt-4 text-lg font-semibold text-slate-700 dark:text-slate-300">
              No appointments found.
            </p>
            <p className="mt-2 text-slate-500 dark:text-slate-400">
              It looks like you don't have any scheduled visits.
            </p>
            <Link
              to="/patient/book-appointment"
              className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-indigo-400 px-6 py-3 font-bold text-white transition-all hover:bg-indigo-500 focus:ring-4 focus:ring-indigo-500/50 dark:bg-indigo-300 dark:text-slate-950"
            >
              <PlusCircle className="h-5 w-5" aria-hidden="true" />
              Book Your First Appointment
            </Link>
          </div>
        ) : (
          <div className="grid gap-8">
            {/* Upcoming Appointments */}
            {upcomingAppointments.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Upcoming
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {upcomingAppointments.map((app) => (
                    <AppointmentCard
                      key={app.id}
                      appointment={app}
                      onAction={handleAction}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Past Appointments */}
            {pastAppointments.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 mt-8">
                  Past & Completed
                </h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {pastAppointments.map((app) => (
                    <AppointmentCard
                      key={app.id}
                      appointment={app}
                      onAction={handleAction}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface AppointmentCardProps {
  appointment: Appointment;
  onAction: (action: string, appointmentId: string) => void;
}

function AppointmentCard({ appointment, onAction }: AppointmentCardProps) {
  const appointmentDate = new Date(appointment.scheduledDateTime);
  const doctorName = appointment.doctor?.user?.lastName
    ? `Dr. ${appointment.doctor.user.lastName}`
    : (appointment.provider ?? "Unknown Provider");
  const doctorSpecialty = appointment.doctor?.specialty;

  const isUpcoming =
    isFuture(appointmentDate) && appointment.status === "Scheduled";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-[#1b253b] transition-all hover:shadow-md">
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`rounded-lg p-2 ${isUpcoming ? "bg-indigo-100 dark:bg-indigo-900/30" : "bg-slate-100 dark:bg-[#24304a]/50"}`}
        >
          <CalendarCheck
            className={`h-5 w-5 ${isUpcoming ? "text-indigo-500 dark:text-indigo-400" : "text-slate-600 dark:text-slate-400"}`}
          />
        </div>
        <h3 className="font-bold text-slate-900 dark:text-white text-lg">
          {appointment.type || "Medical Appointment"}
        </h3>
      </div>

      <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
        <p className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          <span className="font-medium">
            {format(appointmentDate, "PPP")} at {format(appointmentDate, "p")}
          </span>
        </p>
        <p className="flex items-center gap-2">
          <User className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          <span>
            {doctorName} {doctorSpecialty && `(${doctorSpecialty})`}
          </span>
        </p>
        {appointment.location && (
          <p className="flex items-center gap-2">
            <span className="sr-only">Location:</span>
            <span className="text-slate-500 dark:text-slate-400">
              {appointment.location}
            </span>
          </p>
        )}
        <p
          className={`font-semibold ${
            appointment.status === "Scheduled"
              ? "text-indigo-600 dark:text-indigo-400"
              : appointment.status === "Completed"
                ? "text-sky-600 dark:text-sky-400"
                : "text-red-600 dark:text-red-400"
          }`}
        >
          Status: {appointment.status}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={() => onAction("View Details", appointment.id)}
          className="inline-flex items-center justify-center rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-[#24304a] transition-colors"
          aria-label={`View details for ${appointment.type} on ${format(appointmentDate, "PPP")}`}
        >
          Details
        </button>
        {isUpcoming && (
          <>
            <button
              onClick={() => onAction("Reschedule", appointment.id)}
              className="inline-flex items-center justify-center rounded-md border border-yellow-300 bg-yellow-50 px-4 py-2 text-sm font-semibold text-yellow-800 hover:bg-yellow-100 dark:border-yellow-700 dark:bg-yellow-950 dark:text-yellow-300 dark:hover:bg-yellow-900 transition-colors"
              aria-label={`Reschedule ${appointment.type} on ${format(appointmentDate, "PPP")}`}
            >
              Reschedule
            </button>
            <button
              onClick={() => onAction("Cancel", appointment.id)}
              className="inline-flex items-center justify-center rounded-md border border-red-300 bg-red-50 px-4 py-2 text-sm font-semibold text-red-800 hover:bg-red-100 dark:border-red-700 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900 transition-colors"
              aria-label={`Cancel ${appointment.type} on ${format(appointmentDate, "PPP")}`}
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </article>
  );
}
