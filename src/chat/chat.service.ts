import { Injectable } from '@nestjs/common';
import { OpenAiService } from '../openai/openai.service';
import { FaqService } from '../faq/faq.service';
import { ChatMessage } from '../openai/types';

@Injectable()
export class ChatService {
  constructor(
    private readonly openAi: OpenAiService,
    private readonly faqService: FaqService,
  ) {}

  async handleMessage(userMessage: string): Promise<string> {
    // 1️⃣ Recherche FAQ
    const faqs = this.faqService.findRelevantFaqs(userMessage);

    // 2️⃣ Si aucune FAQ → réponse fallback
    if (faqs.length === 0) {
      return 'Je n’ai pas trouvé cette information dans la FAQ. Un agent humain pourra vous aider.';
    }

    // 3️⃣ Construire le contexte FAQ
    const faqContext = faqs
      .map(faq => `Q: ${faq.question}\nR: ${faq.answer}`)
      .join('\n\n');

    // 4️⃣ Prompt strict pour ChatGPT
    const messages: ChatMessage[] = [
      {
        role: 'system',
        content: `
Tu es un chatbot de support client.
Tu dois répondre UNIQUEMENT à partir des informations de la FAQ fournie.
Si la réponse n’est pas explicitement présente dans la FAQ, dis :
"Je n’ai pas trouvé cette information dans la FAQ. Un agent humain pourra vous aider."
N’invente jamais de réponse.
Sois clair, professionnel et concis.
        `,
      },
      {
        role: 'system',
        content: `FAQ disponible :\n${faqContext}`,
      },
      {
        role: 'user',
        content: userMessage,
      },
    ];

    // 5️⃣ Appel OpenAI centralisé
    return this.openAi.chat(messages);
  }
}
