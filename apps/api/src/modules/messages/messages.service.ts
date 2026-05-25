import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class MessagesService {
  constructor(private prisma: PrismaService) {}

  async send(senderId: string, dto: SendMessageDto) {
    return this.prisma.message.create({
      data: {
        senderId,
        receiverId: dto.receiverId,
        content: dto.content,
      },
    });
  }

  async getConversations(userId: string) {
    // Get distinct conversations (last message per other participant)
    const sent = await this.prisma.message.findMany({
      where: { senderId: userId },
      orderBy: { createdAt: 'desc' },
      distinct: ['receiverId'],
      include: { receiver: true },
    });
    const received = await this.prisma.message.findMany({
      where: { receiverId: userId },
      orderBy: { createdAt: 'desc' },
      distinct: ['senderId'],
      include: { sender: true },
    });
    // Combine and sort
    const map = new Map();
    for (const m of sent) {
      map.set(m.receiverId, {
        user: m.receiver,
        lastMessage: m.content,
        time: m.createdAt,
        unread: false,
      });
    }
    for (const m of received) {
      const existing = map.get(m.senderId);
      if (!existing || m.createdAt > existing.time) {
        map.set(m.senderId, {
          user: m.sender,
          lastMessage: m.content,
          time: m.createdAt,
          unread: !m.isRead,
        });
      } else if (!existing.unread && !m.isRead) {
        existing.unread = true;
      }
    }
    return Array.from(map.values()).sort(
      (a, b) => b.time.getTime() - a.time.getTime(),
    );
  }

  async getThread(userId: string, otherUserId: string) {
    const messages = await this.prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: userId },
        ],
      },
      orderBy: { createdAt: 'asc' },
    });
    // Mark received messages as read
    await this.prisma.message.updateMany({
      where: { senderId: otherUserId, receiverId: userId, isRead: false },
      data: { isRead: true },
    });
    return messages;
  }
}
