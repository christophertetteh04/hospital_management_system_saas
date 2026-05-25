import { useState } from "react";
import type { ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Activity,
  BarChart3,
  CalendarCheck,
  CreditCard,
  Download,
  LayoutDashboard,
  Settings,
  Stethoscope,
  UserPlus,
  UsersRound,
} from "lucide-react";
import DashboardLayout from "../components/dashboard/DashboardLayout";
import StatsCard from "../components/dashboard/StatsCard";
import Modal from "../components/Modal";
import { Field, PrimaryButton, SelectField } from "../components/forms/FormPrimitives";
import { adminApi } from "../lib/api/medical";
import type { Role } from "../types/medical";

const menu = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "users", label: "Users", icon: UsersRound },
  { id: "doctors", label: "Doctors", icon: Stethoscope },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function AdminDashboard() {
  const [active, setActive] = useState("dashboard");
  const [userOpen, setUserOpen] = useState(false);
  const queryClient = useQueryClient();
  const stats = useQuery({ queryKey: ["admin", "stats"], queryFn: adminApi.stats });
  const users = useQuery({ queryKey: ["admin", "users"], queryFn: adminApi.users });
  const doctors = useQuery({ queryKey: ["admin", "doctors"], queryFn: adminApi.doctors });
  const bills = useQuery({ queryKey: ["admin", "bills"], queryFn: adminApi.bills });

  const toggleUser = useMutation({
    mutationFn: adminApi.toggleUser,
    onSuccess: () => {
      toast.success("User status updated");
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
    onError: () => toast.error("Could not update user"),
  });

  const markPaid = useMutation({
    mutationFn: adminApi.markBillPaid,
    onSuccess: () => {
      toast.success("Bill marked paid");
      queryClient.invalidateQueries({ queryKey: ["admin", "bills"] });
    },
    onError: () => toast.error("Could not update bill"),
  });

  const s = stats.data;

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Users, doctors, billing, reports, revenue, and hospital settings."
      items={menu}
      active={active}
      onSelect={setActive}
    >
      {active === "dashboard" && s && (
        <div className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard label="Total patients" value={s.totalPatients} detail="All registered" icon={UsersRound} />
            <StatsCard label="Doctors" value={s.totalDoctors} detail="Clinical staff" icon={Stethoscope} />
            <StatsCard label="Appointments today" value={s.appointmentsToday} detail={`${s.appointmentsMonth} this month`} icon={CalendarCheck} />
            <StatsCard label="Revenue paid" value={`$${s.revenuePaid.toLocaleString()}`} detail={`$${s.revenuePending.toLocaleString()} pending`} icon={CreditCard} />
          </div>
          <Panel title="Monthly Activity">
            <div className="grid gap-4 lg:grid-cols-2">
              <Chart title="Appointments" rows={s.monthlyAppointments.map((item) => ({ label: item.month, value: item.count }))} />
              <Chart title="Revenue" rows={s.monthlyRevenue.map((item) => ({ label: item.month, value: item.paid / 1000 }))} suffix="k" />
            </div>
          </Panel>
        </div>
      )}

      {active === "users" && (
        <Panel title="User Management" action={<Button onClick={() => setUserOpen(true)}>Add User</Button>}>
          <div className="grid gap-3">
            {(users.data || []).map((user) => (
              <Card key={user.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-black">{user.firstName} {user.lastName}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                      {user.email} · {user.role} · {user.isActive ? "ACTIVE" : "INACTIVE"}
                    </p>
                  </div>
                  <Button variant="secondary" onClick={() => toggleUser.mutate(user.id)}>
                    {user.isActive ? "Deactivate" : "Activate"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "doctors" && (
        <Panel title="Doctor Management">
          <div className="grid gap-3 lg:grid-cols-2">
            {(doctors.data || []).map((doctor) => (
              <Card key={doctor.id}>
                <h3 className="font-black">Dr. {doctor.firstName} {doctor.lastName}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-300">
                  {doctor.department} · {doctor.specialty} · ${doctor.consultationFee || 0}
                </p>
                <div className="mt-4">
                  <Button variant="secondary" onClick={() => toast.info("Doctor schedule editor placeholder")}>View Schedule</Button>
                </div>
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "billing" && (
        <Panel title="Billing Management">
          <div className="grid gap-3">
            {(bills.data || []).map((bill) => (
              <Card key={bill.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-black">{bill.description}</h3>
                    <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                      {bill.patientName || bill.patientId} · {bill.status}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black">${bill.amount}</p>
                    {bill.status === "UNPAID" && <Button onClick={() => markPaid.mutate(bill.id)}>Mark Paid</Button>}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Panel>
      )}

      {active === "reports" && (
        <Panel title="Reports">
          <div className="grid gap-3 sm:grid-cols-2">
            <ReportCard title="Appointment report" onClick={() => toast.success("Appointment CSV export started")} />
            <ReportCard title="Monthly revenue report" onClick={() => toast.success("Revenue report generated")} />
          </div>
        </Panel>
      )}

      {active === "settings" && (
        <Panel title="System Settings">
          <div className="grid gap-4 lg:grid-cols-2">
            <Card><h3 className="font-black">Hospital Info</h3><p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Name, address, contact, and public details.</p></Card>
            <Card><h3 className="font-black">Departments</h3><p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Manage departments and clinical service lines.</p></Card>
          </div>
        </Panel>
      )}

      <Modal title="Add New User" open={userOpen} onClose={() => setUserOpen(false)}>
        <AddUserForm onDone={() => setUserOpen(false)} />
      </Modal>
    </DashboardLayout>
  );
}

function AddUserForm({ onDone }: { onDone: () => void }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<{ role: Role; firstName: string; lastName: string; email: string; phone: string }>({
    role: "PATIENT",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const mutation = useMutation({
    mutationFn: () => adminApi.createUser(form),
    onSuccess: () => {
      toast.success("User created");
      queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
      onDone();
    },
    onError: () => toast.error("Could not create user"),
  });
  return (
    <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); mutation.mutate(); }}>
      <SelectField label="Role" value={form.role} onChange={(role) => setForm((prev) => ({ ...prev, role: role as Role }))} options={["PATIENT", "DOCTOR", "ADMIN"]} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" value={form.firstName} onChange={(firstName) => setForm((prev) => ({ ...prev, firstName }))} />
        <Field label="Last name" value={form.lastName} onChange={(lastName) => setForm((prev) => ({ ...prev, lastName }))} />
      </div>
      <Field label="Email" type="email" value={form.email} onChange={(email) => setForm((prev) => ({ ...prev, email }))} />
      <Field label="Phone" value={form.phone} onChange={(phone) => setForm((prev) => ({ ...prev, phone }))} />
      <PrimaryButton disabled={mutation.isPending}>Create User</PrimaryButton>
    </form>
  );
}

function Chart({ title, rows, suffix = "" }: { title: string; rows: Array<{ label: string; value: number }>; suffix?: string }) {
  const max = Math.max(...rows.map((row) => row.value), 1);
  return (
    <Card>
      <h3 className="font-black">{title}</h3>
      <div className="mt-5 flex h-52 items-end gap-3">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full rounded-t-2xl bg-gradient-to-t from-indigo-300 to-sky-300 shadow-lg shadow-sky-200/40" style={{ height: `${Math.max((row.value / max) * 100, 10)}%` }} />
            <span className="text-xs font-black text-slate-500 dark:text-slate-300">{row.label}</span>
            <span className="text-[10px] font-bold text-indigo-500">{row.value}{suffix}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ReportCard({ title, onClick }: { title: string; onClick: () => void }) {
  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-black">{title}</h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Generate and export CSV.</p>
        </div>
        <Button onClick={onClick}><Download className="h-4 w-4" /></Button>
      </div>
    </Card>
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
  return <button onClick={onClick} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-black transition hover:-translate-y-0.5 ${classes}`}>{children}</button>;
}
