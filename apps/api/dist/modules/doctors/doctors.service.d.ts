import { PrismaService } from '../../prisma/prisma.service';
export declare class DoctorsService {
    private prisma;
    constructor(prisma: PrismaService);
    findByUserId(userId: string): Promise<({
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
    }) | null>;
}
