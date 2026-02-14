import { Injectable } from '@nestjs/common';
import { FAQ_DATA, FaqItem } from './faq.data';
import { normalize } from './text-normalizer';

@Injectable()
export class FaqService {

  findRelevantFaqs(userMessage: string): FaqItem[] {
    const normalizedMessage = normalize(userMessage);

    return FAQ_DATA.filter(faq => {
      const normalizedQuestion = normalize(faq.question);
      return normalizedMessage.includes(normalizedQuestion)
        || normalizedQuestion.includes(normalizedMessage);
    });
  }
}
