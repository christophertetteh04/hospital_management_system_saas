import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class LabReportsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.labReport.findMany({
      include: {
        doctor: { include: { user: true } },
        patient: { include: { user: true } },
      },
    });
  }

  async findByPatient(patientId: string) {
    return this.prisma.labReport.findMany({
      where: { patientId },
      include: { doctor: { include: { user: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  // other existing methods like create, etc.
}
