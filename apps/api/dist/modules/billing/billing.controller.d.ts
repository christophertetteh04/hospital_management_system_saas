import { BillingService } from './billing.service';
export declare class BillingController {
    private billingService;
    constructor(billingService: BillingService);
    findAll(patientId?: string): Promise<({
        items: {
            id: string;
            createdAt: Date;
            description: string;
            billId: string;
            quantity: number;
            unitPrice: number;
            total: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        patientId: string;
        description: string | null;
        status: import("@prisma/client").$Enums.PaymentStatus;
        appointmentId: string | null;
        amount: number;
        tax: number;
        totalAmount: number;
        paymentMethod: string | null;
        paymentDate: Date | null;
        dueDate: Date;
    })[]>;
}
