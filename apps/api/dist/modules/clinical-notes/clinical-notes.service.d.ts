import { PrismaService } from '../../prisma/prisma.service';
import { CreateClinicalNoteDto } from './dto/clinical-notes.dto';
export declare class ClinicalNotesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateClinicalNoteDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        authorId: string;
        type: string;
        content: string;
    }>;
    findByPatient(patientId: string): Promise<({
        author: {
            firstName: string;
            lastName: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        authorId: string;
        type: string;
        content: string;
    })[]>;
}
