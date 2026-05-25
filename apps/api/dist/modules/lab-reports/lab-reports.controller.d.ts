import { LabReportsService } from './lab-reports.service';
export declare class LabReportsController {
    private labReportsService;
    constructor(labReportsService: LabReportsService);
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
