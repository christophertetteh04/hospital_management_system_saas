import { Controller, Post, Get, Body, UseGuards } from "@nestjs/common";
import { ChatService } from "./chat.service";
import { SendMessageDto } from "./dto/chat-message.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { GetUser } from "../../common/decorators/get-user.decorator";
import { User } from "@prisma/client";

@Controller("chat")
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post("send")
  sendMessage(@GetUser() user: User, @Body() dto: SendMessageDto) {
    return this.chatService.sendMessage(user, dto);
  }

  @Get("history")
  getHistory(@GetUser() user: User) {
    return this.chatService.getHistory(user.id);
  }
}
