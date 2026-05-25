import { IsUUID, IsString, IsOptional } from 'class-validator';

export class CreateClinicalNoteDto {
  @IsUUID()
  patientId: string;

  @IsString()
  type: string;

  @IsString()
  chiefComplaint: string;

  @IsOptional()
  @IsString()
  hpi?: string;

  @IsOptional()
  @IsString()
  assessment?: string;

  @IsOptional()
  @IsString()
  plan?: string;
}
