import { Role } from '@prisma/client';
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class RegisterDto {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    role?: Role;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: string;
    emergencyContact?: string;
    address?: string;
    specialization?: string;
    qualification?: string;
    experienceYears?: number;
    consultationFee?: number;
}
