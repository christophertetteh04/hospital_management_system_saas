import { PrismaService } from '../../prisma/prisma.service';
import { SendMessageDto } from './dto/send-message.dto';
export declare class MessagesService {
    private prisma;
    constructor(prisma: PrismaService);
    send(senderId: string, dto: SendMessageDto): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        receiverId: string;
        isRead: boolean;
        senderId: string;
    }>;
    getConversations(userId: string): Promise<any[]>;
    getThread(userId: string, otherUserId: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        receiverId: string;
        isRead: boolean;
        senderId: string;
    }[]>;
}
