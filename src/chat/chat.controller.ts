import { Body, Controller, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatDto } from './dto/chat.dto';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async chat(@Body() dto: ChatDto) {
    const reply = await this.chatService.handleMessage(dto.message);
    return { reply };
  }
}
