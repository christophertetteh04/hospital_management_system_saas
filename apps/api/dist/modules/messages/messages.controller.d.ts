import { MessagesService } from './messages.service';
import { SendMessageDto } from './dto/send-message.dto';
export declare class MessagesController {
    private messagesService;
    constructor(messagesService: MessagesService);
    send(req: any, dto: SendMessageDto): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        receiverId: string;
        isRead: boolean;
        senderId: string;
    }>;
    getConversations(req: any): Promise<any[]>;
    getThread(req: any, otherUserId: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        receiverId: string;
        isRead: boolean;
        senderId: string;
    }[]>;
    getMessages(req: any, patientId?: string): Promise<any[]>;
}
