import { PrismaService } from '../../prisma/prisma.service';
import { CreatePatientDto, UpdatePatientDto } from './dto/patient.dto';
import { PatientProfileDto } from './dto/patient-profile.dto';
export declare class PatientsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(search?: string): Promise<({
        user: {
            email: string;
            firstName: string;
            lastName: string;
            phone: string | null;
            id: string;
            isActive: boolean;
        };
    } & {
        dateOfBirth: Date;
        gender: string;
        bloodGroup: string | null;
        emergencyContact: string | null;
        address: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        emergencyPhone: string | null;
        medicalHistory: string | null;
        allergies: string | null;
        userId: string;
    })[]>;
    findOne(id: string): Promise<{
        user: {
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            phone: string | null;
            role: import("@prisma/client").$Enums.Role;
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
        appointments: ({
            doctor: {
                user: {
                    email: string;
                    password: string;
                    firstName: string;
                    lastName: string;
                    phone: string | null;
                    role: import("@prisma/client").$Enums.Role;
                    id: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                };
            } & {
                specialization: string;
                qualification: string;
                experienceYears: number;
                consultationFee: number;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                userId: string;
                availableFrom: string | null;
                availableTo: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            patientId: string;
            scheduledDateTime: Date;
            doctorId: string;
            status: import("@prisma/client").$Enums.AppointmentStatus;
            symptoms: string | null;
            diagnosis: string | null;
            notes: string | null;
        })[];
        prescriptions: ({
            doctor: {
                user: {
                    email: string;
                    password: string;
                    firstName: string;
                    lastName: string;
                    phone: string | null;
                    role: import("@prisma/client").$Enums.Role;
                    id: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                };
            } & {
                specialization: string;
                qualification: string;
                experienceYears: number;
                consultationFee: number;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                userId: string;
                availableFrom: string | null;
                availableTo: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            patientId: string;
            prescribedAt: Date;
            doctorId: string;
            appointmentId: string | null;
            medication: string;
            dosage: string;
            duration: string;
            instructions: string | null;
            refillsTotal: number;
            refillsUsed: number;
            pharmacistId: string | null;
        })[];
        bills: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            patientId: string;
            description: string | null;
            status: import("@prisma/client").$Enums.PaymentStatus;
            appointmentId: string | null;
            amount: number;
            tax: number;
            totalAmount: number;
            paymentMethod: string | null;
            paymentDate: Date | null;
            dueDate: Date;
        }[];
        medicalRecords: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            patientId: string;
            recordType: string;
            title: string;
            description: string | null;
            date: Date;
            fileUrl: string | null;
            createdBy: string;
        }[];
    } & {
        dateOfBirth: Date;
        gender: string;
        bloodGroup: string | null;
        emergencyContact: string | null;
        address: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        emergencyPhone: string | null;
        medicalHistory: string | null;
        allergies: string | null;
        userId: string;
    }>;
    create(dto: CreatePatientDto): Promise<{
        user: {
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            phone: string | null;
            role: import("@prisma/client").$Enums.Role;
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        dateOfBirth: Date;
        gender: string;
        bloodGroup: string | null;
        emergencyContact: string | null;
        address: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        emergencyPhone: string | null;
        medicalHistory: string | null;
        allergies: string | null;
        userId: string;
    }>;
    update(id: string, dto: UpdatePatientDto): Promise<{
        user: {
            email: string;
            password: string;
            firstName: string;
            lastName: string;
            phone: string | null;
            role: import("@prisma/client").$Enums.Role;
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } & {
        dateOfBirth: Date;
        gender: string;
        bloodGroup: string | null;
        emergencyContact: string | null;
        address: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        emergencyPhone: string | null;
        medicalHistory: string | null;
        allergies: string | null;
        userId: string;
    }>;
    delete(id: string): Promise<{
        message: string;
    }>;
    getMedicalHistory(id: string): Promise<{
        medicalRecords: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            patientId: string;
            recordType: string;
            title: string;
            description: string | null;
            date: Date;
            fileUrl: string | null;
            createdBy: string;
        }[];
        consultations: {
            doctor: {
                user: {
                    email: string;
                    password: string;
                    firstName: string;
                    lastName: string;
                    phone: string | null;
                    role: import("@prisma/client").$Enums.Role;
                    id: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                };
            } & {
                specialization: string;
                qualification: string;
                experienceYears: number;
                consultationFee: number;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                userId: string;
                availableFrom: string | null;
                availableTo: string | null;
            };
            scheduledDateTime: Date;
            symptoms: string | null;
            diagnosis: string | null;
        }[];
        prescriptions: ({
            doctor: {
                user: {
                    email: string;
                    password: string;
                    firstName: string;
                    lastName: string;
                    phone: string | null;
                    role: import("@prisma/client").$Enums.Role;
                    id: string;
                    isActive: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                };
            } & {
                specialization: string;
                qualification: string;
                experienceYears: number;
                consultationFee: number;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                userId: string;
                availableFrom: string | null;
                availableTo: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            patientId: string;
            prescribedAt: Date;
            doctorId: string;
            appointmentId: string | null;
            medication: string;
            dosage: string;
            duration: string;
            instructions: string | null;
            refillsTotal: number;
            refillsUsed: number;
            pharmacistId: string | null;
        })[];
        labReports: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            result: string | null;
            patientId: string;
            fileUrl: string | null;
            doctorId: string;
            status: import("@prisma/client").$Enums.LabReportStatus;
            notes: string | null;
            appointmentId: string | null;
            labTechnicianId: string | null;
            testName: string;
            referenceRange: string | null;
            reportedAt: Date | null;
            labRequestId: string | null;
        }[];
    }>;
    findMe(userId: string): Promise<PatientProfileDto>;
    findByDoctor(doctorId: string): Promise<{
        id: string;
        name: string;
        mrn: string;
        age: number;
        gender: string;
        dob: string;
        priority: string;
        status: string;
        lastVisit: string;
        nextAppt: string;
        conditions: string[];
        allergies: string[];
    }[]>;
    getPatientVisits(patientId: string): Promise<{
        id: string;
        date: string;
        type: string;
        provider: string;
        summary: string;
        diagnosis: string;
    }[]>;
    getPatientLabs(patientId: string): Promise<({
        doctor: {
            user: {
                email: string;
                password: string;
                firstName: string;
                lastName: string;
                phone: string | null;
                role: import("@prisma/client").$Enums.Role;
                id: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            specialization: string;
            qualification: string;
            experienceYears: number;
            consultationFee: number;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            availableFrom: string | null;
            availableTo: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        result: string | null;
        patientId: string;
        fileUrl: string | null;
        doctorId: string;
        status: import("@prisma/client").$Enums.LabReportStatus;
        notes: string | null;
        appointmentId: string | null;
        labTechnicianId: string | null;
        testName: string;
        referenceRange: string | null;
        reportedAt: Date | null;
        labRequestId: string | null;
    })[]>;
    getPatientMedications(patientId: string): Promise<({
        doctor: {
            user: {
                email: string;
                password: string;
                firstName: string;
                lastName: string;
                phone: string | null;
                role: import("@prisma/client").$Enums.Role;
                id: string;
                isActive: boolean;
                createdAt: Date;
                updatedAt: Date;
            };
        } & {
            specialization: string;
            qualification: string;
            experienceYears: number;
            consultationFee: number;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            availableFrom: string | null;
            availableTo: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        prescribedAt: Date;
        doctorId: string;
        appointmentId: string | null;
        medication: string;
        dosage: string;
        duration: string;
        instructions: string | null;
        refillsTotal: number;
        refillsUsed: number;
        pharmacistId: string | null;
    })[]>;
    getPatientNotes(patientId: string): Promise<({
        author: {
            firstName: string;
            lastName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        authorId: string;
        type: string;
        content: string;
    })[]>;
}
