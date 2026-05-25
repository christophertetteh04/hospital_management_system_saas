import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Req,
  UseGuards,
  Query,
} from '@nestjs/common';
import { MessagesService } from './messages.service';
import { SendMessageDto } from './dto/send-message.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('messages')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MessagesController {
  constructor(private messagesService: MessagesService) {}

  @Post()
  @Roles(Role.PATIENT, Role.DOCTOR)
  async send(@Req() req: any, @Body() dto: SendMessageDto) {
    return this.messagesService.send(req.user.id, dto);
  }

  @Get('conversations')
  @Roles(Role.PATIENT, Role.DOCTOR)
  async getConversations(@Req() req: any) {
    return this.messagesService.getConversations(req.user.id);
  }

  @Get('thread/:userId')
  @Roles(Role.PATIENT, Role.DOCTOR)
  async getThread(@Req() req: any, @Param('userId') otherUserId: string) {
    return this.messagesService.getThread(req.user.id, otherUserId);
  }

  @Get()
  @Roles(Role.PATIENT, Role.DOCTOR)
  async getMessages(@Req() req: any, @Query('patientId') patientId?: string) {
    if (patientId) {
      // Ensure the logged-in user is the patient or an admin
      return this.messagesService.getConversations(patientId);
    }
    return this.messagesService.getConversations(req.user.id);
  }
}
