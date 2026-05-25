import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ClinicalNotesService } from './clinical-notes.service';
import { CreateClinicalNoteDto } from './dto/clinical-notes.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('clinical-notes')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ClinicalNotesController {
  constructor(private clinicalNotesService: ClinicalNotesService) {}

  @Post()
  @Roles(Role.DOCTOR)
  async create(@Req() req: any, @Body() dto: CreateClinicalNoteDto) {
    return this.clinicalNotesService.create(req.user.id, dto);
  }

  @Get('patient/:patientId')
  @Roles(Role.DOCTOR, Role.PATIENT)
  async getByPatient(@Param('patientId') patientId: string) {
    return this.clinicalNotesService.findByPatient(patientId);
  }
}
