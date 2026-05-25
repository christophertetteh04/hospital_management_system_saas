import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';

@Injectable()
export class PrescriptionsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePrescriptionDto) {
    return this.prisma.prescription.create({
      data: {
        patientId: dto.patientId,
        doctorId: dto.doctorId,
        medication: dto.medication,
        dosage: dto.dosage,
        duration: dto.duration,
        instructions: dto.instructions,
        refillsTotal: dto.refillsTotal || 0,
      },
    });
  }

  async findByPatient(patientId: string) {
    return this.prisma.prescription.findMany({
      where: { patientId },
      include: { doctor: { include: { user: true } } },
      orderBy: { prescribedAt: 'desc' },
    });
  }

  async requestRefill(prescriptionId: string) {
    const prescription = await this.prisma.prescription.findUnique({
      where: { id: prescriptionId },
    });
    if (!prescription) {
      throw new NotFoundException('Prescription not found');
    }
    if (prescription.refillsUsed >= prescription.refillsTotal) {
      throw new BadRequestException('No refills remaining');
    }
    return this.prisma.prescription.update({
      where: { id: prescriptionId },
      data: { refillsUsed: { increment: 1 } },
    });
  }
}
