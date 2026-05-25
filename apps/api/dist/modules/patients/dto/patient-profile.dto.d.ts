import { User, Patient, MedicalRecord } from '@prisma/client';
export declare class PatientProfileDto {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    dateOfBirth: Date;
    gender: string;
    bloodGroup?: string;
    address?: string;
    emergencyContact?: string;
    emergencyPhone?: string;
    mrn?: string;
    allergies?: Array<{
        name: string;
        severity: string;
        reaction: string;
    }>;
    conditions?: Array<{
        name: string;
        icdCode: string;
        diagnosedDate: string;
    }>;
    immunizations?: Array<{
        name: string;
        date: string;
        nextDue?: string;
    }>;
    static fromPatient(patient: Patient & {
        user: User;
        medicalRecords?: MedicalRecord[];
    }): PatientProfileDto;
}
