import { IsString, IsOptional, IsUUID, MinLength } from "class-validator";

export class SendMessageDto {
  @IsString()
  @MinLength(1)
  message: string;

  @IsOptional()
  @IsUUID()
  patientId?: string; // Optional context for doctors viewing specific patient data
}
