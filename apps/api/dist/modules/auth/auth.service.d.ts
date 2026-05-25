import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        email: string;
        firstName: string;
        lastName: string;
        phone: string | null;
        role: import("@prisma/client").$Enums.Role;
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    login(dto: LoginDto): Promise<{
        accessToken: string;
        user: {
            patient: {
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
            } | null;
            doctor: {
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
            } | null;
            email: string;
            firstName: string;
            lastName: string;
            phone: string | null;
            role: import("@prisma/client").$Enums.Role;
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
}
