import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { EventsGateway } from '../../events/events.gateway';
import {
  CreateAppointmentDto,
  UpdateAppointmentDto,
} from './dto/appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    private prisma: PrismaService,
    private eventsGateway: EventsGateway,
  ) {}

  async findAll(filters?: any) {
    const where: any = {};
    if (filters?.patientId) where.patientId = filters.patientId;
    if (filters?.doctorId) where.doctorId = filters.doctorId;
    if (filters?.status) where.status = filters.status;
    return this.prisma.appointment.findMany({
      where,
      include: {
        patient: { include: { user: true } },
        doctor: { include: { user: true } },
      },
      orderBy: { scheduledDateTime: 'asc' },
    });
  }

  async findOne(id: string) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: { include: { user: true } },
        doctor: { include: { user: true } },
      },
    });
    if (!appointment) throw new NotFoundException('Appointment not found');
    return appointment;
  }

  async create(dto: CreateAppointmentDto) {
    const appointment = await this.prisma.appointment.create({
      data: {
        patientId: dto.patientId,
        doctorId: dto.doctorId,
        scheduledDateTime: new Date(dto.scheduledDateTime),
        symptoms: dto.symptoms,
      },
      include: {
        patient: { include: { user: true } },
        doctor: { include: { user: true } },
      },
    });
    this.eventsGateway.sendToUser(
      appointment.patient.userId,
      'appointment-created',
      appointment,
    );
    this.eventsGateway.sendToUser(
      appointment.doctor.userId,
      'appointment-created',
      appointment,
    );
    return appointment;
  }

  async update(id: string, dto: UpdateAppointmentDto) {
    return this.prisma.appointment.update({
      where: { id },
      data: {
        scheduledDateTime: dto.scheduledDateTime
          ? new Date(dto.scheduledDateTime)
          : undefined,
        status: dto.status,
        diagnosis: dto.diagnosis,
        notes: dto.notes,
      },
      include: {
        patient: { include: { user: true } },
        doctor: { include: { user: true } },
      },
    });
  }
}
