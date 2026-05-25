import { ClinicalNotesService } from './clinical-notes.service';
import { CreateClinicalNoteDto } from './dto/clinical-notes.dto';
export declare class ClinicalNotesController {
    private clinicalNotesService;
    constructor(clinicalNotesService: ClinicalNotesService);
    create(req: any, dto: CreateClinicalNoteDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        authorId: string;
        type: string;
        content: string;
    }>;
    getByPatient(patientId: string): Promise<({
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
