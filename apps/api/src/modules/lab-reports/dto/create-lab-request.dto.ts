import { IsString, IsUUID, IsOptional } from 'class-validator';

export class CreateLabRequestDto {
  @IsUUID()
  patientId: string;

  @IsUUID()
  doctorId: string;

  @IsString()
  testName: string;

  @IsOptional()
  @IsString()
  urgency?: string; // NORMAL, URGENT

  @IsOptional()
  @IsString()
  notes?: string;
}
