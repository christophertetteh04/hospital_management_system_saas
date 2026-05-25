import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateClinicalNoteDto } from './dto/clinical-notes.dto';

@Injectable()
export class ClinicalNotesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateClinicalNoteDto) {
    const content = `Chief Complaint: ${dto.chiefComplaint}\n\nHPI: ${dto.hpi || ''}\n\nAssessment: ${dto.assessment || ''}\n\nPlan: ${dto.plan || ''}`;
    return this.prisma.clinicalNote.create({
      data: {
        patientId: dto.patientId,
        authorId: userId,
        type: dto.type,
        content,
      },
    });
  }

  async findByPatient(patientId: string) {
    return this.prisma.clinicalNote.findMany({
      where: { patientId },
      include: { author: { select: { firstName: true, lastName: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }
}
