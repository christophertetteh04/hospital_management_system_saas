import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PrescriptionsService } from './prescriptions.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('prescriptions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PrescriptionsController {
  constructor(private prescriptionsService: PrescriptionsService) {}

  @Get()
  @Roles(Role.PATIENT, Role.DOCTOR, Role.ADMIN)
  async findAll(@Query('patientId') patientId?: string) {
    if (patientId) {
      return this.prescriptionsService.findByPatient(patientId);
    }
    return [];
  }

  @Post()
  @Roles(Role.DOCTOR)
  async create(@Body() dto: CreatePrescriptionDto) {
    return this.prescriptionsService.create(dto);
  }

  @Post(':id/refill')
  @Roles(Role.PATIENT)
  async requestRefill(@Param('id') id: string) {
    return this.prescriptionsService.requestRefill(id);
  }
}
