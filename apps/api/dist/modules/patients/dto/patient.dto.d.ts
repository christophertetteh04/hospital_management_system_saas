export declare class CreatePatientDto {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    dateOfBirth: string;
    gender: string;
    bloodGroup?: string;
    emergencyContact?: string;
    emergencyPhone?: string;
    address?: string;
    medicalHistory?: string;
    allergies?: string;
}
declare const UpdatePatientDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreatePatientDto>>;
export declare class UpdatePatientDto extends UpdatePatientDto_base {
}
export {};
