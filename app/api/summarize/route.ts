import { APIError, OpenAIError } from 'openai';
import { summarizeWithOpenAI } from '../../../lib/summarize-with-openai';

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: 'Некорректный формат JSON.' },
      { status: 400 },
    );
  }

  if (
    typeof body !== 'object' ||
    body === null ||
    !('text' in body) ||
    typeof body.text !== 'string' ||
    body.text.trim().length === 0
  ) {
    return Response.json({ error: 'Введите текст встречи.' }, { status: 400 });
  }

  try {
    const result = await summarizeWithOpenAI(body.text);
    return Response.json(result);
  } catch (error) {
    if (error instanceof APIError) {
      console.error('[summarize] OpenAI request failed', {
        status: error.status ?? null,
      });
    } else if (error instanceof OpenAIError) {
      console.error('[summarize] OpenAI client failed');
    } else {
      console.error('[summarize] Processing failed');
    }
    return Response.json(
      { error: 'Не удалось сформировать резюме. Попробуйте ещё раз.' },
      { status: 502 },
    );
  }
}
