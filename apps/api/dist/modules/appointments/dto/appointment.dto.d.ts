import { AppointmentStatus } from '@prisma/client';
export declare class CreateAppointmentDto {
    patientId: string;
    doctorId: string;
    scheduledDateTime: string;
    symptoms?: string;
}
export declare class UpdateAppointmentDto {
    scheduledDateTime?: string;
    status?: AppointmentStatus;
    diagnosis?: string;
    notes?: string;
}
