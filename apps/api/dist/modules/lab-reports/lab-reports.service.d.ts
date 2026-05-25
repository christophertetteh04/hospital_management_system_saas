import { PrismaService } from '../../prisma/prisma.service';
export declare class LabReportsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        patient: {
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
        };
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
    findByPatient(patientId: string): Promise<({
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
}
