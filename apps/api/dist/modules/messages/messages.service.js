"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessagesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let MessagesService = class MessagesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async send(senderId, dto) {
        return this.prisma.message.create({
            data: {
                senderId,
                receiverId: dto.receiverId,
                content: dto.content,
            },
        });
    }
    async getConversations(userId) {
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
            }
            else if (!existing.unread && !m.isRead) {
                existing.unread = true;
            }
        }
        return Array.from(map.values()).sort((a, b) => b.time.getTime() - a.time.getTime());
    }
    async getThread(userId, otherUserId) {
        const messages = await this.prisma.message.findMany({
            where: {
                OR: [
                    { senderId: userId, receiverId: otherUserId },
                    { senderId: otherUserId, receiverId: userId },
                ],
            },
            orderBy: { createdAt: 'asc' },
        });
        await this.prisma.message.updateMany({
            where: { senderId: otherUserId, receiverId: userId, isRead: false },
            data: { isRead: true },
        });
        return messages;
    }
};
exports.MessagesService = MessagesService;
exports.MessagesService = MessagesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MessagesService);
//# sourceMappingURL=messages.service.js.map