import 'server-only';

import OpenAI from 'openai';
import type { MeetingResult } from '../types/meeting';
import { meetingResultSchema } from './meeting-result-schema';
import { parseMeetingResult } from './parse-meeting-result';
import type { Language } from './translations';

export async function summarizeWithOpenAI(
  meetingText: string,
  language: Language,
): Promise<MeetingResult> {
  const openai = new OpenAI({ maxRetries: 0 });

  const response = await openai.responses.create({
    model: 'gpt-6-luna',
    reasoning: { effort: 'xhigh' },
    instructions: [
      'Подведи итоги встречи и выдели задачи, открытые вопросы и предложения.',
      'В резюме кратко изложи основные темы и принятые решения, без второстепенных подробностей и повторов.',
      'Не добавляй факты, которых нет в тексте, и не превращай предложения в задачи.',
      'Если текст не содержит сведений о встрече, сообщи об этом в summary, а списки задач, открытых вопросов и предложений оставь пустыми.',
      'Пиши резюме, задачи, открытые вопросы и предложения на языке исходного текста, когда его можно уверенно определить.',
      `Если язык текста нельзя уверенно определить, например в бессмысленном наборе символов, используй ${language === 'en' ? 'английский' : 'русский'} язык интерфейса.`,
      'Передавай смысл близко к исходным формулировкам: сохраняй позицию участника, условия и степень определённости; не домысливай причины или намерения.',
      'По возможности используй термины и формулировки встречи; если перефразирование может исказить смысл, приведи короткую цитату.',
      'В открытые вопросы включай нерешённые вопросы, обсуждавшиеся на встрече; не создавай вопросы только из-за неполноты контекста.',
      'Не повторяй в открытых вопросах детали конкретных задач: их действия, ответственных, сроки и обсуждаемые варианты указывай в самих задачах.',
      'Если ответственный или срок не определён, укажи value: null.',
      'Если обсуждалось несколько вариантов без решения, перечисли их в options; иначе оставь options пустым.',
      'Сохраняй относительные сроки и не переноси общий срок проекта на отдельные задачи без прямой договорённости.',
    ].join(' '),
    input: meetingText,
    store: false,
    text: {
      format: {
        type: 'json_schema',
        name: 'meeting_result',
        strict: true,
        schema: meetingResultSchema,
      },
    },
  });

  if (response.status !== 'completed') {
    throw new Error('Модель не завершила обработку.');
  }

  if (
    response.output.some(
      (item) =>
        item.type === 'message' &&
        item.content.some((content) => content.type === 'refusal'),
    )
  ) {
    throw new Error('Модель отказалась обработать текст.');
  }

  if (!response.output_text) {
    throw new Error('Модель не вернула текст ответа.');
  }

  return parseMeetingResult(response.output_text);
}
