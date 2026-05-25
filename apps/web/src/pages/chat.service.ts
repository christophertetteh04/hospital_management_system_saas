import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import OpenAI from "openai";
import { SendMessageDto } from "./dto/chat-message.dto";
import { User } from "@prisma/client";

@Injectable()
export class ChatService {
  private openai: OpenAI;
  private readonly logger = new Logger(ChatService.name);

  constructor(private prisma: PrismaService) {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async sendMessage(user: User, dto: SendMessageDto) {
    const { message, patientId } = dto;

    // 1. Build context-aware system prompt
    const systemPrompt = this.buildSystemPrompt(user, patientId);

    // 2. Call OpenAI
    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4-turbo-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      const reply = response.choices[0].message.content;

      // 3. Persist conversation
      await this.prisma.$transaction([
        this.prisma.chatMessage.create({
          data: { userId: user.id, role: "USER", content: message, patientId },
        }),
        this.prisma.chatMessage.create({
          data: {
            userId: user.id,
            role: "ASSISTANT",
            content: reply,
            patientId,
          },
        }),
      ]);

      return { content: reply };
    } catch (error) {
      this.logger.error(`OpenAI Error: ${error.message}`);
      return {
        content:
          "I'm currently experiencing a connection issue with my medical knowledge base. Please try again in a moment or contact clinical support.",
      };
    }
  }

  async getHistory(userId: string) {
    return this.prisma.chatMessage.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
      take: 50,
    });
  }

  private buildSystemPrompt(user: any, patientId?: string): string {
    const base = `You are the MediCare OS Virtual Assistant. Style: Professional, empathetic, and minimalist. 
    The current user is a ${user.role}. `;

    switch (user.role) {
      case "PATIENT":
        return (
          base +
          `Assist with: Appointment scheduling, prescription refills, and viewing lab results. 
        Do not provide definitive medical diagnoses. If asked for an emergency, tell them to call 911 immediately.`
        );

      case "DOCTOR":
        return (
          base +
          `Assist with: Summarizing patient records, checking clinical guidelines, and managing schedules. 
        Contextualize data for patientId: ${patientId || "None"}. Provide precise clinical summaries.`
        );

      case "ADMIN":
        return (
          base +
          `Assist with: System analytics, hospital operations, and staff management queries. 
        Provide data-driven operational insights.`
        );

      default:
        return base + `Provide general information about MediCare OS services.`;
    }
  }
}
