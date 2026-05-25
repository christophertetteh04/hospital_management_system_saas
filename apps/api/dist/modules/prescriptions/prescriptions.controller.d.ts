import { PrescriptionsService } from './prescriptions.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
export declare class PrescriptionsController {
    private prescriptionsService;
    constructor(prescriptionsService: PrescriptionsService);
    findAll(patientId?: string): Promise<({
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
    create(dto: CreatePrescriptionDto): Promise<{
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
    }>;
    requestRefill(id: string): Promise<{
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
    }>;
}
