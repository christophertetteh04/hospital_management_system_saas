import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { BillingService } from './billing.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('billing')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BillingController {
  constructor(private billingService: BillingService) {}

  @Get()
  @Roles(Role.ADMIN, Role.PATIENT)
  async findAll(@Query('patientId') patientId?: string) {
    if (patientId) {
      return this.billingService.findByPatient(patientId);
    }
    return [];
  }
}
