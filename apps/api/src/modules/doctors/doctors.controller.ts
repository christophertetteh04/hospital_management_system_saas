import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { DoctorsService } from './doctors.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('doctors')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DoctorsController {
  constructor(private doctorsService: DoctorsService) {}

  @Get('me')
  @Roles(Role.DOCTOR)
  async getMe(@Req() req: any) {
    const doctor = await this.doctorsService.findByUserId(req.user.id);
    if (!doctor) throw new Error('Doctor profile not found');
    return {
      id: doctor.id,
      firstName: req.user.firstName,
      lastName: req.user.lastName,
      email: req.user.email,
      specialty: doctor.specialization,
      department: 'Internal Medicine', // or doctor.department if added
      npi: '1234567890', // placeholder
      phone: req.user.phone,
    };
  }
}
