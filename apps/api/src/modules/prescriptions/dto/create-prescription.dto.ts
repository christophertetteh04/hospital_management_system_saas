import { IsString, IsUUID, IsOptional, IsInt, Min } from 'class-validator';

export class CreatePrescriptionDto {
  @IsUUID()
  patientId: string;

  @IsUUID()
  doctorId: string;

  @IsOptional()
  @IsUUID()
  appointmentId?: string;

  @IsString()
  medication: string;

  @IsString()
  dosage: string;

  @IsString()
  duration: string;

  @IsOptional()
  @IsString()
  instructions?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  refillsTotal?: number;
}
