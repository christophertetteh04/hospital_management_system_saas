import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { LabReportsService } from './lab-reports.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('lab-reports')
@UseGuards(JwtAuthGuard, RolesGuard)
export class LabReportsController {
  constructor(private labReportsService: LabReportsService) {}

  @Get()
  @Roles(Role.PATIENT, Role.DOCTOR, Role.ADMIN)
  async findAll(@Query('patientId') patientId?: string) {
    if (patientId) {
      return this.labReportsService.findByPatient(patientId);
    }
    return this.labReportsService.findAll();
  }
}
