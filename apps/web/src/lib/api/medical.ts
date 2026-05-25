import api from "./client";
import type {
  AdminStats,
  Appointment,
  Bill,
  ClinicalNote,
  Doctor,
  LabReport,
  LabRequest,
  Patient,
  Prescription,
  User,
} from "../../types/medical";

const today = new Date();
const isoAt = (hour: number) => {
  const date = new Date(today);
  date.setHours(hour, 30, 0, 0);
  return date.toISOString();
};

export const mock = {
  appointments: [
    {
      id: "apt-1",
      patientId: "patient-1",
      doctorId: "doctor-1",
      patientName: "Maya Chen",
      doctorName: "Dr. Aurora Mills",
      department: "Cardiology",
      scheduledDateTime: isoAt(9),
      type: "Consultation",
      reason: "Chest discomfort follow-up",
      status: "CONFIRMED",
    },
    {
      id: "apt-2",
      patientId: "patient-1",
      doctorId: "doctor-2",
      patientName: "Eli Mensah",
      doctorName: "Dr. Noah Reed",
      department: "Diagnostics",
      scheduledDateTime: isoAt(13),
      type: "Lab review",
      reason: "Review CBC panel",
      status: "SCHEDULED",
    },
  ] satisfies Appointment[],
  prescriptions: [
    {
      id: "rx-1",
      patientId: "patient-1",
      doctorId: "doctor-1",
      patientName: "Maya Chen",
      medication: "Atorvastatin",
      dosage: "20mg daily",
      duration: "30 days",
      instructions: "Take after dinner.",
      datePrescribed: today.toISOString(),
      refillsLeft: 2,
    },
    {
      id: "rx-2",
      patientId: "patient-1",
      doctorId: "doctor-1",
      patientName: "Maya Chen",
      medication: "Lisinopril",
      dosage: "10mg daily",
      duration: "60 days",
      instructions: "Monitor blood pressure twice weekly.",
      datePrescribed: today.toISOString(),
      refillsLeft: 0,
    },
  ] satisfies Prescription[],
  labReports: [
    {
      id: "lab-1",
      patientId: "patient-1",
      doctorId: "doctor-1",
      patientName: "Maya Chen",
      testName: "Complete Blood Count",
      date: today.toISOString(),
      status: "COMPLETED",
      resultLink: "#",
      values: [
        { name: "WBC", value: "6.2", range: "4.0 - 11.0" },
        { name: "Hemoglobin", value: "13.8", range: "12.0 - 16.0" },
      ],
    },
    {
      id: "lab-2",
      patientId: "patient-1",
      doctorId: "doctor-1",
      patientName: "Maya Chen",
      testName: "Lipid Panel",
      date: today.toISOString(),
      status: "PENDING",
    },
  ] satisfies LabReport[],
  bills: [
    {
      id: "bill-1",
      patientId: "patient-1",
      patientName: "Maya Chen",
      description: "Cardiology consultation",
      amount: 180,
      dueDate: today.toISOString(),
      status: "UNPAID",
    },
    {
      id: "bill-2",
      patientId: "patient-1",
      patientName: "Maya Chen",
      description: "Laboratory panel",
      amount: 95,
      dueDate: today.toISOString(),
      status: "PAID",
    },
  ] satisfies Bill[],
  patients: [
    {
      id: "patient-1",
      mrn: "MRN-2048",
      firstName: "Maya",
      lastName: "Chen",
      email: "maya@example.com",
      phone: "+1 (555) 018-2048",
      address: "124 Lavender Ave",
      emergencyContact: "Jon Chen",
    },
    {
      id: "patient-2",
      mrn: "MRN-3110",
      firstName: "Eli",
      lastName: "Mensah",
      email: "eli@example.com",
      phone: "+1 (555) 011-9090",
    },
  ] satisfies Patient[],
  doctors: [
    {
      id: "doctor-1",
      firstName: "Aurora",
      lastName: "Mills",
      email: "aurora@hospital.com",
      specialty: "Cardiology",
      department: "Heart Center",
      consultationFee: 180,
      status: "ACTIVE",
    },
    {
      id: "doctor-2",
      firstName: "Noah",
      lastName: "Reed",
      email: "noah@hospital.com",
      specialty: "Diagnostics",
      department: "Laboratory",
      consultationFee: 140,
      status: "ACTIVE",
    },
  ] satisfies Doctor[],
  labRequests: [
    {
      id: "req-1",
      patientId: "patient-1",
      doctorId: "doctor-1",
      patientName: "Maya Chen",
      testName: "Lipid Panel",
      urgency: "ROUTINE",
      notes: "Fasting sample preferred.",
      status: "PENDING",
    },
  ] satisfies LabRequest[],
};

export async function withFallback<T>(request: Promise<{ data: T }>, fallback: T) {
  try {
    const response = await request;
    return response.data;
  } catch {
    return fallback;
  }
}

export const authApi = {
  login: async (payload: { email: string; password: string }) => {
    const { data } = await api.post<{ user: User; accessToken: string; token?: string }>(
      "/auth/login",
      payload,
    );
    return { user: data.user, token: data.accessToken || data.token || "" };
  },
  register: async (payload: Record<string, string>) => {
    const { data } = await api.post("/auth/register", payload);
    return data;
  },
  changePassword: (payload: { oldPassword: string; newPassword: string }) =>
    api.put("/auth/change-password", payload),
};

export const patientApi = {
  me: () => withFallback(api.get<Patient>("/patients/me"), mock.patients[0]),
  updateMe: (payload: Partial<Patient>) => api.put("/patients/me", payload),
  appointments: (patientId: string) =>
    withFallback(api.get<Appointment[]>(`/appointments?patientId=${patientId}`), mock.appointments),
  createAppointment: (payload: Partial<Appointment>) => api.post("/appointments", payload),
  cancelAppointment: (id: string) => api.put(`/appointments/${id}/cancel`),
  prescriptions: (patientId: string) =>
    withFallback(api.get<Prescription[]>(`/prescriptions?patientId=${patientId}`), mock.prescriptions),
  requestRefill: (id: string) => api.post(`/prescriptions/${id}/refill`),
  labReports: (patientId: string) =>
    withFallback(api.get<LabReport[]>(`/lab-reports?patientId=${patientId}`), mock.labReports),
  labReport: (id: string) =>
    withFallback(api.get<LabReport>(`/lab-reports/${id}`), mock.labReports.find((r) => r.id === id) || mock.labReports[0]),
  bills: (patientId: string) =>
    withFallback(api.get<Bill[]>(`/bills?patientId=${patientId}`), mock.bills),
};

export const doctorApi = {
  appointments: (doctorId: string) =>
    withFallback(api.get<Appointment[]>(`/appointments?doctorId=${doctorId}`), mock.appointments),
  updateAppointment: (id: string, payload: Partial<Appointment>) =>
    api.put(`/appointments/${id}`, payload),
  patients: (doctorId: string) =>
    withFallback(api.get<Patient[]>(`/patients?doctorId=${doctorId}`), mock.patients),
  patient: (id: string) =>
    withFallback(api.get<Patient>(`/patients/${id}`), mock.patients.find((p) => p.id === id) || mock.patients[0]),
  createPrescription: (payload: Partial<Prescription>) => api.post("/prescriptions", payload),
  prescriptions: (doctorId: string) =>
    withFallback(api.get<Prescription[]>(`/prescriptions?doctorId=${doctorId}`), mock.prescriptions),
  createLabRequest: (payload: Partial<LabRequest>) => api.post("/lab-requests", payload),
  labRequests: (doctorId: string) =>
    withFallback(api.get<LabRequest[]>(`/lab-requests?doctorId=${doctorId}`), mock.labRequests),
  labReports: (doctorId: string) =>
    withFallback(api.get<LabReport[]>(`/lab-reports?doctorId=${doctorId}`), mock.labReports),
  createClinicalNote: (payload: ClinicalNote) => api.post("/clinical-notes", payload),
};

export const adminApi = {
  stats: () =>
    withFallback(api.get<AdminStats>("/admin/stats"), {
      totalPatients: 4820,
      totalDoctors: 128,
      appointmentsToday: 74,
      appointmentsMonth: 1640,
      appointmentsAll: 28540,
      revenuePaid: 642000,
      revenuePending: 88000,
      monthlyAppointments: [
        { month: "Jan", count: 980 },
        { month: "Feb", count: 1180 },
        { month: "Mar", count: 1360 },
        { month: "Apr", count: 1240 },
        { month: "May", count: 1640 },
      ],
      monthlyRevenue: [
        { month: "Jan", paid: 420000, pending: 54000 },
        { month: "Feb", paid: 500000, pending: 62000 },
        { month: "Mar", paid: 580000, pending: 70000 },
        { month: "Apr", paid: 550000, pending: 66000 },
        { month: "May", paid: 642000, pending: 88000 },
      ],
    }),
  users: () =>
    withFallback(api.get<User[]>("/admin/users"), [
      {
        id: "u-1",
        firstName: "Maya",
        lastName: "Chen",
        email: "maya@example.com",
        role: "PATIENT",
        isActive: true,
      },
      {
        id: "u-2",
        firstName: "Aurora",
        lastName: "Mills",
        email: "aurora@hospital.com",
        role: "DOCTOR",
        isActive: true,
      },
    ]),
  createUser: (payload: Partial<User> & { phone?: string }) => api.post("/admin/users", payload),
  toggleUser: (id: string) => api.put(`/admin/users/${id}/toggle-status`),
  doctors: () => withFallback(api.get<Doctor[]>("/admin/doctors"), mock.doctors),
  updateDoctor: (id: string, payload: Partial<Doctor>) => api.put(`/admin/doctors/${id}`, payload),
  bills: () => withFallback(api.get<Bill[]>("/admin/bills"), mock.bills),
  markBillPaid: (id: string) => api.put(`/admin/bills/${id}/pay`),
  reportsAppointments: () => api.get("/admin/reports/appointments"),
  reportsRevenue: () => api.get("/admin/reports/revenue"),
};
