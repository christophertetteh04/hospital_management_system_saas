import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto, UpdateAppointmentDto } from './dto/appointment.dto';
export declare class AppointmentsController {
    private appointmentsService;
    constructor(appointmentsService: AppointmentsService);
    findAll(query: any): Promise<({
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
        patientId: string;
        scheduledDateTime: Date;
        doctorId: string;
        status: import("@prisma/client").$Enums.AppointmentStatus;
        symptoms: string | null;
        diagnosis: string | null;
        notes: string | null;
    })[]>;
    findOne(id: string): Promise<{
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
        patientId: string;
        scheduledDateTime: Date;
        doctorId: string;
        status: import("@prisma/client").$Enums.AppointmentStatus;
        symptoms: string | null;
        diagnosis: string | null;
        notes: string | null;
    }>;
    create(dto: CreateAppointmentDto): Promise<{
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
        patientId: string;
        scheduledDateTime: Date;
        doctorId: string;
        status: import("@prisma/client").$Enums.AppointmentStatus;
        symptoms: string | null;
        diagnosis: string | null;
        notes: string | null;
    }>;
    update(id: string, dto: UpdateAppointmentDto): Promise<{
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
        patientId: string;
        scheduledDateTime: Date;
        doctorId: string;
        status: import("@prisma/client").$Enums.AppointmentStatus;
        symptoms: string | null;
        diagnosis: string | null;
        notes: string | null;
    }>;
}
