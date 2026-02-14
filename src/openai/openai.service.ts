import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class OpenAiService {
  private readonly client: OpenAI;
  private readonly logger = new Logger(OpenAiService.name);

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }


  async chat(
    messages: { role: 'system' | 'user' | 'assistant'; content: string }[],
  ): Promise<string> {
    try {
      const response = await this.client.chat.completions.create({
        model: 'gpt-4.1-mini',
        messages,
        temperature: 0.3,
        max_tokens: 500,
      });

      return response.choices[0].message.content ?? '';

    } catch (error) {
      this.logger.error('Erreur OpenAI', error);

      throw new ServiceUnavailableException(
        'Le service de support est temporairement indisponible. Veuillez réessayer plus tard.',
      );
    }
  }
}
