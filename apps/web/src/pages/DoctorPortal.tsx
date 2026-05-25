import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  CalendarCheck,
  FileHeart,
  FlaskConical,
  LayoutDashboard,
  MessageCircle,
  Pill,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import AppointmentCard from "../components/dashboard/AppointmentCard";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import StatsCard from "../components/dashboard/StatsCard";
import Modal from "../components/Modal";
import PatientChart from "../components/PatientChart";
import LabRequestForm from "../components/forms/LabRequestForm";
import PrescriptionForm from "../components/forms/PrescriptionForm";
import { doctorApi } from "../lib/api/medical";
import { useAuthStore } from "../lib/store/auth.store";

const menu = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "appointments", label: "Appointments", icon: CalendarCheck },
  { id: "patients", label: "Patients", icon: UsersRound },
  { id: "prescriptions", label: "Prescriptions", icon: Pill },
  { id: "labs", label: "Lab Requests", icon: FlaskConical },
  { id: "messages", label: "Messages", icon: MessageCircle },
];

export default function DoctorPortal() {
  const [active, setActive] = useState("dashboard");
  const [query, setQuery] = useState("");
  const [prescriptionOpen, setPrescriptionOpen] = useState(false);
  const [labOpen, setLabOpen] = useState(false);
  const [chartPatientId, setChartPatientId] = useState<string | null>(null);
  const { user } = useAuthStore();
  const doctorId = user?.doctor?.id || user?.id || "doctor-1";
  const queryClient = useQueryClient();

  const appointments = useQuery({
    queryKey: ["doctor", "appointments", doctorId],
    queryFn: () => doctorApi.appointments(doctorId),
  });
  const patients = useQuery({
    queryKey: ["doctor", "patients", doctorId],
    queryFn: () => doctorApi.patients(doctorId),
  });
  const prescriptions = useQuery({
    queryKey: ["doctor", "prescriptions", doctorId],
    queryFn: () => doctorApi.prescriptions(doctorId),
  });
  const labRequests = useQuery({
    queryKey: ["doctor", "labRequests", doctorId],
    queryFn: () => doctorApi.labRequests(doctorId),
  });
  const labReports = useQuery({
    queryKey: ["doctor", "labReports", doctorId],
    queryFn: () => doctorApi.labReports(doctorId),
  });

  const updateAppointment = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "IN_PROGRESS" | "COMPLETED" }) =>
      doctorApi.updateAppointment(id, { status }),
    onSuccess: () => {
      toast.success("Appointment updated");
      queryClient.invalidateQueries({ queryKey: ["doctor", "appointments"] });
    },
    onError: () => toast.error("Could not update appointment"),
  });

  const patientRows = patients.data || [];
  const appointmentRows = appointments.data || [];
  const prescriptionRows = prescriptions.data || [];
  const reportRows = labReports.data || [];
  const labRequestRows = labRequests.data || [];
  const filteredPatients = useMemo(
    () =>
      patientRows.filter((patient) =>
        `${patient.firstName} ${patient.lastName} ${patient.mrn || ""}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [patientRows, query],
  );
  const selectedPatient = patientRows.find((patient) => patient.id === chartPatientId);

  return (
    <DashboardLayout
      title="Doctor Portal"
      subtitle="Clinical schedule, patient charts, prescriptions, labs, and messaging."
      items={menu}
      active={active}
      onSelect={setActive}
    >
      {active === "dashboard" && (
        <div className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard label="Today's appointments" value={appointmentRows.length} detail="Live schedule" icon={CalendarCheck} />
            <StatsCard label="Pending lab requests" value={labRequestRows.filter((item) => item.status === "PENDING").length} detail="Needs review" icon={FlaskConical} />
            <StatsCard label="Unread messages" value={6} detail="Patient inbox" icon={MessageCircle} />
            <StatsCard label="Active patients" value={patientRows.length} detail="Assigned panel" icon={UsersRound} />
          </div>
          <Panel title="Today's appointments">
            <div className="grid gap-3 lg:grid-cols-2">
              {appointmentRows.map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))}
            </div>
          </Panel>
        </div>
      )}

      {active === "appointments" && (
        <Panel title="Full Schedule">
          <div className="grid gap-3">
            {appointmentRows.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                actions={
                  <>
                    <Button onClick={() => updateAppointment.mutate({ id: appointment.id, status: "IN_PROGRESS" })}>Start Visit</Button>
                    <Button onClick={() => updateAppointment.mutate({ id: appointment.id, status: "COMPLETED" })} variant="secondary">Complete</Button>
                    <Button onClick={() => setPrescriptionOpen(true)} variant="secondary">Write Rx</Button>
                    <Button onClick={() => setLabOpen(true)} variant="secondary">Order Lab</Button>
                  </>
                }
              />
            ))}
          </div>
        </Panel>
      )}

      {active === "patients" && (
        <Panel title="Patients">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or MRN"
            className="mb-4 h-12 w-full rounded-full border border-white/80 bg-white/80 px-5 text-sm font-semibold outline-none dark:border-white/10 dark:bg-white/10"
          />
          <div className="grid gap-3 lg:grid-cols-2">
            {filteredPatients.map((patient) => (
              <Card key={patient.id}>
                <h3 className="text-lg font-black">{patient.firstName} {patient.lastName}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
                  {patient.mrn || patient.id} · {patient.email}
                </p>
                <div className="mt-4">
                  <Button onClick={() => setChartPatientId(patient.id)}>View Chart</Button>
                </div>
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "prescriptions" && (
        <Panel title="Prescriptions" action={<Button onClick={() => setPrescriptionOpen(true)}>Write New Prescription</Button>}>
          <div className="grid gap-3 lg:grid-cols-2">
            {prescriptionRows.map((item) => (
              <Card key={item.id}>
                <h3 className="font-black">{item.medication}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
                  {item.patientName || item.patientId} · {item.dosage} · {item.duration}
                </p>
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "labs" && (
        <Panel title="Lab Requests" action={<Button onClick={() => setLabOpen(true)}>Create Lab Request</Button>}>
          <div className="grid gap-3 lg:grid-cols-2">
            {labRequestRows.map((item) => (
              <Card key={item.id}>
                <h3 className="font-black">{item.testName}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
                  {item.patientName || item.patientId} · {item.urgency} · {item.status}
                </p>
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "messages" && (
        <Panel title="Messages">
          <div className="grid gap-3 lg:grid-cols-[18rem_1fr]">
            <Card><h3 className="font-black">Maya Chen</h3><p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Question about refill timing.</p></Card>
            <Card><h3 className="font-black">Thread</h3><p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Secure messaging placeholder for patient care conversations.</p></Card>
          </div>
        </Panel>
      )}

      <Modal title="Write Prescription" open={prescriptionOpen} onClose={() => setPrescriptionOpen(false)}>
        <PrescriptionForm patients={patientRows} onDone={() => setPrescriptionOpen(false)} />
      </Modal>
      <Modal title="Create Lab Request" open={labOpen} onClose={() => setLabOpen(false)}>
        <LabRequestForm patients={patientRows} onDone={() => setLabOpen(false)} />
      </Modal>
      <Modal title="Patient Chart" open={Boolean(selectedPatient)} onClose={() => setChartPatientId(null)}>
        {selectedPatient && (
          <PatientChart
            patient={selectedPatient}
            appointments={appointmentRows.filter((item) => item.patientId === selectedPatient.id)}
            prescriptions={prescriptionRows.filter((item) => item.patientId === selectedPatient.id)}
            labReports={reportRows.filter((item) => item.patientId === selectedPatient.id)}
          />
        )}
      </Modal>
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
  return <article className="rounded-[1.75rem] border border-white/80 bg-white/72 p-5 shadow-lg shadow-slate-200/50 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 dark:shadow-indigo-950/30">{children}</article>;
}

function Button({ children, onClick, variant = "primary" }: { children: ReactNode; onClick?: () => void; variant?: "primary" | "secondary" }) {
  const classes = variant === "secondary" ? "bg-white/80 text-slate-700 hover:bg-white dark:bg-white/10 dark:text-white" : "bg-gradient-to-r from-sky-400 to-indigo-400 text-white shadow-lg shadow-sky-300/30";
  return <button onClick={onClick} className={`rounded-full px-4 py-2 text-sm font-black transition hover:-translate-y-0.5 ${classes}`}>{children}</button>;
}
