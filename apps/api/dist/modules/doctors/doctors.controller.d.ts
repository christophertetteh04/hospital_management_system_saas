import { DoctorsService } from './doctors.service';
export declare class DoctorsController {
    private doctorsService;
    constructor(doctorsService: DoctorsService);
    getMe(req: any): Promise<{
        id: string;
        firstName: any;
        lastName: any;
        email: any;
        specialty: string;
        department: string;
        npi: string;
        phone: any;
    }>;
}
