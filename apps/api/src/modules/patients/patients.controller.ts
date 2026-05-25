import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import { PatientsService } from './patients.service';
import { CreatePatientDto, UpdatePatientDto } from './dto/patient.dto';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('patients')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PatientsController {
  constructor(private patientsService: PatientsService) {}

  @Get()
  @Roles(Role.ADMIN, Role.DOCTOR, Role.RECEPTIONIST)
  async findAll(@Query('search') search?: string) {
    return this.patientsService.findAll(search);
  }

  @Get('me')
  @Roles(Role.PATIENT)
  async getMe(@Req() req: any) {
    return this.patientsService.findMe(req.user.id);
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.DOCTOR, Role.RECEPTIONIST, Role.PATIENT)
  async findOne(@Param('id') id: string) {
    return this.patientsService.findOne(id);
  }

  @Post()
  @Roles(Role.ADMIN, Role.RECEPTIONIST)
  async create(@Body() dto: CreatePatientDto) {
    return this.patientsService.create(dto);
  }

  @Put(':id')
  @Roles(Role.ADMIN, Role.DOCTOR, Role.RECEPTIONIST)
  async update(@Param('id') id: string, @Body() dto: UpdatePatientDto) {
    return this.patientsService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  async delete(@Param('id') id: string) {
    return this.patientsService.delete(id);
  }

  @Get(':id/medical-history')
  @Roles(Role.ADMIN, Role.DOCTOR, Role.PATIENT)
  async getMedicalHistory(@Param('id') id: string) {
    return this.patientsService.getMedicalHistory(id);
  }

  @Get(':id/visits')
  @Roles(Role.DOCTOR, Role.PATIENT)
  async getVisits(@Param('id') id: string) {
    return this.patientsService.getPatientVisits(id);
  }

  @Get(':id/labs')
  @Roles(Role.DOCTOR, Role.PATIENT)
  async getLabs(@Param('id') id: string) {
    return this.patientsService.getPatientLabs(id);
  }

  @Get(':id/medications')
  @Roles(Role.DOCTOR, Role.PATIENT)
  async getMedications(@Param('id') id: string) {
    return this.patientsService.getPatientMedications(id);
  }

  @Get(':id/notes')
  @Roles(Role.DOCTOR, Role.PATIENT)
  async getNotes(@Param('id') id: string) {
    return this.patientsService.getPatientNotes(id);
  }
}
