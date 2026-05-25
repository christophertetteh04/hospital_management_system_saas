export type Role = "PATIENT" | "DOCTOR" | "ADMIN";

export type Status = "ACTIVE" | "INACTIVE";
export type AppointmentStatus =
  | "SCHEDULED"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
  isActive?: boolean;
  patient?: { id: string };
  doctor?: { id: string };
}

export interface Patient {
  id: string;
  userId?: string;
  mrn?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  emergencyContact?: string;
  dateOfBirth?: string;
}

export interface Doctor {
  id: string;
  userId?: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  specialty?: string;
  department?: string;
  consultationFee?: number;
  status?: Status;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  patientName?: string;
  doctorName?: string;
  department?: string;
  scheduledDateTime: string;
  type: string;
  reason?: string;
  status: AppointmentStatus;
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId?: string;
  patientName?: string;
  medication: string;
  dosage: string;
  duration?: string;
  instructions: string;
  datePrescribed: string;
  refillsLeft: number;
}

export interface LabReport {
  id: string;
  patientId: string;
  doctorId?: string;
  patientName?: string;
  testName: string;
  date: string;
  status: "PENDING" | "COMPLETED";
  resultLink?: string;
  values?: Array<{ name: string; value: string; range: string }>;
}

export interface LabRequest {
  id: string;
  patientId: string;
  doctorId: string;
  patientName?: string;
  testName: string;
  urgency: "ROUTINE" | "URGENT" | "STAT";
  notes?: string;
  status: "PENDING" | "COMPLETED";
}

export interface Bill {
  id: string;
  patientId: string;
  patientName?: string;
  description: string;
  amount: number;
  dueDate: string;
  status: "PAID" | "UNPAID";
}

export interface AdminStats {
  totalPatients: number;
  totalDoctors: number;
  appointmentsToday: number;
  appointmentsMonth: number;
  appointmentsAll: number;
  revenuePaid: number;
  revenuePending: number;
  monthlyAppointments: Array<{ month: string; count: number }>;
  monthlyRevenue: Array<{ month: string; paid: number; pending: number }>;
}

export interface ClinicalNote {
  patientId: string;
  note: string;
}
