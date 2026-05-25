import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePatientDto, UpdatePatientDto } from './dto/patient.dto';
import { PatientProfileDto } from './dto/patient-profile.dto';
import * as bcrypt from 'bcryptjs';
import { Role } from '@prisma/client';

@Injectable()
export class PatientsService {
  constructor(private prisma: PrismaService) {}

  async findAll(search?: string) {
    const where: any = {};
    if (search) {
      where.user = {
        OR: [
          { firstName: { contains: search, mode: 'insensitive' } },
          { lastName: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
        ],
      };
    }
    return this.prisma.patient.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            phone: true,
            isActive: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        user: true,
        appointments: {
          include: { doctor: { include: { user: true } } },
          orderBy: { scheduledDateTime: 'desc' },
          take: 10,
        },
        prescriptions: {
          include: { doctor: { include: { user: true } } },
          orderBy: { prescribedAt: 'desc' },
          take: 5,
        },
        bills: { orderBy: { createdAt: 'desc' }, take: 5 },
        medicalRecords: { orderBy: { date: 'desc' } },
      },
    });
    if (!patient) throw new NotFoundException('Patient not found');
    return patient;
  }

  async create(dto: CreatePatientDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        firstName: dto.firstName,
        lastName: dto.lastName,
        phone: dto.phone,
        role: Role.PATIENT,
      },
    });
    return this.prisma.patient.create({
      data: {
        userId: user.id,
        dateOfBirth: new Date(dto.dateOfBirth),
        gender: dto.gender,
        bloodGroup: dto.bloodGroup,
        emergencyContact: dto.emergencyContact,
        emergencyPhone: dto.emergencyPhone,
        address: dto.address,
        medicalHistory: dto.medicalHistory,
        allergies: dto.allergies,
      },
      include: { user: true },
    });
  }

  async update(id: string, dto: UpdatePatientDto) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: { user: true },
    });
    if (!patient) throw new NotFoundException('Patient not found');
    const updatedPatient = await this.prisma.patient.update({
      where: { id },
      data: {
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
        gender: dto.gender,
        bloodGroup: dto.bloodGroup,
        emergencyContact: dto.emergencyContact,
        emergencyPhone: dto.emergencyPhone,
        address: dto.address,
        medicalHistory: dto.medicalHistory,
        allergies: dto.allergies,
      },
      include: { user: true },
    });
    if (dto.firstName || dto.lastName || dto.phone) {
      await this.prisma.user.update({
        where: { id: patient.userId },
        data: {
          firstName: dto.firstName,
          lastName: dto.lastName,
          phone: dto.phone,
        },
      });
    }
    return updatedPatient;
  }

  async delete(id: string) {
    const patient = await this.prisma.patient.findUnique({ where: { id } });
    if (!patient) throw new NotFoundException('Patient not found');
    await this.prisma.user.update({
      where: { id: patient.userId },
      data: { isActive: false },
    });
    return { message: 'Patient deactivated successfully' };
  }

  async getMedicalHistory(id: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        medicalRecords: { orderBy: { date: 'desc' } },
        appointments: {
          select: {
            diagnosis: true,
            symptoms: true,
            scheduledDateTime: true,
            doctor: { include: { user: true } },
          },
          where: { diagnosis: { not: null } },
          orderBy: { scheduledDateTime: 'desc' },
        },
        prescriptions: {
          include: { doctor: { include: { user: true } } },
          orderBy: { prescribedAt: 'desc' },
        },
        labReports: {
          where: { status: 'COMPLETED' },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
    if (!patient) throw new NotFoundException('Patient not found');
    return {
      medicalRecords: patient.medicalRecords,
      consultations: patient.appointments,
      prescriptions: patient.prescriptions,
      labReports: patient.labReports,
    };
  }

  async findMe(userId: string): Promise<PatientProfileDto> {
    const patient = await this.prisma.patient.findUnique({
      where: { userId },
      include: { user: true, medicalRecords: true },
    });
    if (!patient) throw new NotFoundException('Patient profile not found');
    return PatientProfileDto.fromPatient(patient);
  }

  // ==================== NEW METHODS FOR DOCTOR PORTAL ====================

  async findByDoctor(doctorId: string) {
    const appointments = await this.prisma.appointment.findMany({
      where: { doctorId },
      include: { patient: { include: { user: true } } },
      distinct: ['patientId'],
    });
    return appointments.map((a) => ({
      id: a.patient.id,
      name: `${a.patient.user.firstName} ${a.patient.user.lastName}`,
      mrn: `MRN-${a.patient.id.slice(-6)}`,
      age: new Date().getFullYear() - a.patient.dateOfBirth.getFullYear(),
      gender: a.patient.gender,
      dob: a.patient.dateOfBirth.toISOString().split('T')[0],
      priority: 'routine', // you may compute from conditions or last visit
      status: a.patient.user.isActive ? 'stable' : 'inactive',
      lastVisit: a.scheduledDateTime.toISOString().split('T')[0],
      nextAppt: '',
      conditions: a.patient.medicalHistory ? [a.patient.medicalHistory] : [],
      allergies: a.patient.allergies ? a.patient.allergies.split(',') : [],
    }));
  }

  async getPatientVisits(patientId: string) {
    const appointments = await this.prisma.appointment.findMany({
      where: { patientId, status: 'COMPLETED' },
      include: { doctor: { include: { user: true } } },
      orderBy: { scheduledDateTime: 'desc' },
    });
    return appointments.map((a) => ({
      id: a.id,
      date: a.scheduledDateTime.toISOString().split('T')[0],
      type: 'Consultation', // or derive from appointment type if field exists
      provider: `Dr. ${a.doctor.user.firstName} ${a.doctor.user.lastName}`,
      summary: a.notes || a.diagnosis || 'No summary provided',
      diagnosis: a.diagnosis || '',
    }));
  }

  async getPatientLabs(patientId: string) {
    return this.prisma.labReport.findMany({
      where: { patientId },
      include: { doctor: { include: { user: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getPatientMedications(patientId: string) {
    return this.prisma.prescription.findMany({
      where: { patientId },
      include: { doctor: { include: { user: true } } },
      orderBy: { prescribedAt: 'desc' },
    });
  }

  async getPatientNotes(patientId: string) {
    return this.prisma.clinicalNote.findMany({
      where: { patientId },
      include: { author: { select: { firstName: true, lastName: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}
