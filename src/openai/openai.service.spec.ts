import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import OpenAI from 'openai';
import { ChatMessage } from './types'; // import du type

@Injectable()
export class OpenAiService {
  private readonly client: OpenAI;
  private readonly logger = new Logger(OpenAiService.name);

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

 async chat(messages: ChatMessage[]): Promise<string> {
  try {
    const response = await this.client.chat.completions.create({
      model: 'gpt-4.1-mini',
      messages,
      temperature: 0.3,
      max_tokens: 500,
    });

    const content = response.choices[0].message.content;

    // ✅ gérer le cas null
    if (!content) {
      return 'Le service de support est temporairement indisponible. Veuillez réessayer plus tard.';
    }

    return content;

  } catch (error) {
    this.logger.error('Erreur OpenAI', error);

    throw new ServiceUnavailableException(
      'Le service de support est temporairement indisponible. Veuillez réessayer plus tard.',
    );
  }
}

}
