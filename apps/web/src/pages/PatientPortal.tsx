import { useState } from "react";
import type { ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  CalendarCheck,
  CreditCard,
  FileHeart,
  FlaskConical,
  LayoutDashboard,
  Pill,
  Settings,
} from "lucide-react";
import AppointmentCard from "../components/dashboard/AppointmentCard";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import StatsCard from "../components/dashboard/StatsCard";
import Modal from "../components/Modal";
import BookAppointmentForm from "../components/forms/BookAppointmentForm";
import ChangePasswordModal from "../components/ChangePasswordModal";
import ProfileEditModal from "../components/ProfileEditModal";
import { patientApi } from "../lib/api/medical";

const menu = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "appointments", label: "Appointments", icon: CalendarCheck },
  { id: "prescriptions", label: "Prescriptions", icon: Pill },
  { id: "labs", label: "Lab Results", icon: FlaskConical },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "profile", label: "Profile", icon: Settings },
];

export default function PatientPortal() {
  const [active, setActive] = useState("dashboard");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [labId, setLabId] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const queryClient = useQueryClient();

  const patient = useQuery({ queryKey: ["patient", "me"], queryFn: patientApi.me });
  const patientId = patient.data?.id || "patient-1";
  const appointments = useQuery({
    queryKey: ["patient", "appointments", patientId],
    queryFn: () => patientApi.appointments(patientId),
  });
  const prescriptions = useQuery({
    queryKey: ["patient", "prescriptions", patientId],
    queryFn: () => patientApi.prescriptions(patientId),
  });
  const labs = useQuery({
    queryKey: ["patient", "labs", patientId],
    queryFn: () => patientApi.labReports(patientId),
  });
  const bills = useQuery({
    queryKey: ["patient", "bills", patientId],
    queryFn: () => patientApi.bills(patientId),
  });
  const selectedLab = useQuery({
    queryKey: ["patient", "lab", labId],
    queryFn: () => patientApi.labReport(labId || ""),
    enabled: Boolean(labId),
  });

  const cancelMutation = useMutation({
    mutationFn: patientApi.cancelAppointment,
    onSuccess: () => {
      toast.success("Appointment cancelled");
      queryClient.invalidateQueries({ queryKey: ["patient", "appointments"] });
    },
    onError: () => toast.error("Could not cancel appointment"),
  });

  const refillMutation = useMutation({
    mutationFn: patientApi.requestRefill,
    onSuccess: () => toast.success("Refill requested"),
    onError: () => toast.error("Could not request refill"),
  });

  const appts = appointments.data || [];
  const rx = prescriptions.data || [];
  const labReports = labs.data || [];
  const billRows = bills.data || [];
  const amountDue = billRows
    .filter((bill) => bill.status === "UNPAID")
    .reduce((total, bill) => total + bill.amount, 0);

  return (
    <DashboardLayout
      title="Patient Portal"
      subtitle="Appointments, prescriptions, labs, bills, and profile settings."
      items={menu}
      active={active}
      onSelect={setActive}
    >
      {active === "dashboard" && (
        <div className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard label="Upcoming appointments" value={appts.length} detail="Synced with care team" icon={CalendarCheck} />
            <StatsCard label="Active prescriptions" value={rx.length} detail="Refill aware" icon={Pill} />
            <StatsCard label="Recent labs" value={labReports.length} detail="Secure reports" icon={FlaskConical} />
            <StatsCard label="Bills due" value={`$${amountDue}`} detail="Pay online" icon={CreditCard} />
          </div>
          <Panel title="Upcoming appointments">
            <div className="grid gap-3 lg:grid-cols-2">
              {appts.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))}
            </div>
          </Panel>
        </div>
      )}

      {active === "appointments" && (
        <Panel
          title="Appointments"
          action={<Button onClick={() => setBookingOpen(true)}>Book New Appointment</Button>}
        >
          <div className="grid gap-3">
            {appts.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                actions={
                  ["SCHEDULED", "CONFIRMED"].includes(appointment.status) && (
                    <Button variant="danger" onClick={() => cancelMutation.mutate(appointment.id)}>
                      Cancel
                    </Button>
                  )
                }
              />
            ))}
          </div>
        </Panel>
      )}

      {active === "prescriptions" && (
        <Panel title="Prescriptions">
          <div className="grid gap-3 lg:grid-cols-2">
            {rx.map((item) => (
              <Card key={item.id}>
                <h3 className="text-lg font-black">{item.medication}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
                  {item.dosage} · {item.instructions}
                </p>
                <p className="mt-3 text-xs font-black text-indigo-500">
                  Refills left: {item.refillsLeft}
                </p>
                {item.refillsLeft > 0 && (
                  <div className="mt-4">
                    <Button onClick={() => refillMutation.mutate(item.id)}>Request Refill</Button>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "labs" && (
        <Panel title="Laboratory Reports">
          <div className="grid gap-3 lg:grid-cols-2">
            {labReports.map((report) => (
              <Card key={report.id}>
                <h3 className="text-lg font-black">{report.testName}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
                  {new Date(report.date).toLocaleDateString()} · {report.status}
                </p>
                <div className="mt-4">
                  <Button onClick={() => setLabId(report.id)}>View Details</Button>
                </div>
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "billing" && (
        <Panel title="Billing">
          <div className="grid gap-3">
            {billRows.map((bill) => (
              <Card key={bill.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-black">{bill.description}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                      Due {new Date(bill.dueDate).toLocaleDateString()} · {bill.status}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black">${bill.amount}</p>
                    {bill.status === "UNPAID" && (
                      <Button onClick={() => toast.info("Payment gateway placeholder")}>Pay Now</Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "profile" && patient.data && (
        <Panel
          title="Profile"
          action={
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setProfileOpen(true)}>Edit Profile</Button>
              <Button onClick={() => setPasswordOpen(true)} variant="secondary">Change Password</Button>
            </div>
          }
        >
          <Card>
            <h3 className="text-2xl font-black">
              {patient.data.firstName} {patient.data.lastName}
            </h3>
            <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
              {patient.data.email} · {patient.data.phone || "No phone"} · {patient.data.address || "No address"}
            </p>
          </Card>
        </Panel>
      )}

      <Modal title="Book New Appointment" open={bookingOpen} onClose={() => setBookingOpen(false)}>
        <BookAppointmentForm onDone={() => setBookingOpen(false)} />
      </Modal>
      <Modal title="Lab Results" open={Boolean(labId)} onClose={() => setLabId(null)}>
        <div className="grid gap-3">
          {selectedLab.data?.values?.map((value) => (
            <Card key={value.name}>
              <div className="flex justify-between gap-4">
                <span className="font-black">{value.name}</span>
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-300">
                  {value.value} · Ref {value.range}
                </span>
              </div>
            </Card>
          )) || <p className="text-sm font-semibold text-slate-500">Results pending.</p>}
        </div>
      </Modal>
      {patient.data && <ProfileEditModal open={profileOpen} onClose={() => setProfileOpen(false)} patient={patient.data} />}
      <ChangePasswordModal open={passwordOpen} onClose={() => setPasswordOpen(false)} />
    </DashboardLayout>
  );
}

function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-[2rem] border border-white/80 bg-white/54 p-4 shadow-[0_24px_80px_rgba(96,111,160,0.12)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-black">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <article className="rounded-[1.75rem] border border-white/80 bg-white/72 p-5 shadow-lg shadow-slate-200/50 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">
      {children}
    </article>
  );
}

function Button({ children, onClick, variant = "primary" }: { children: ReactNode; onClick?: () => void; variant?: "primary" | "secondary" | "danger" }) {
  const classes =
    variant === "danger"
      ? "bg-rose-100 text-rose-600 hover:bg-rose-200 dark:bg-rose-400/15 dark:text-rose-200"
      : variant === "secondary"
        ? "bg-white/80 text-slate-700 hover:bg-white dark:bg-white/10 dark:text-white"
        : "bg-gradient-to-r from-sky-400 to-indigo-400 text-white shadow-lg shadow-sky-300/30";
  return (
    <button onClick={onClick} className={`rounded-full px-4 py-2 text-sm font-black transition hover:-translate-y-0.5 ${classes}`}>
      {children}
    </button>
  );
}
