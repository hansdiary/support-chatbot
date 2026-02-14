import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { OpenAiModule } from '../openai/openai.module';
import { FaqModule } from '../faq/faq.module';

@Module({
  imports: [OpenAiModule, FaqModule],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}
