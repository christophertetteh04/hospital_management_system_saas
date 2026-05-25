export declare class CreatePrescriptionDto {
    patientId: string;
    doctorId: string;
    appointmentId?: string;
    medication: string;
    dosage: string;
    duration: string;
    instructions?: string;
    refillsTotal?: number;
}
