import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { APIError, OpenAIError } from 'openai';

const result = {
  summary: 'Обсудили макет.',
  tasks: [],
  openQuestions: [],
  suggestions: [],
};
const calls: Array<{ text: string; language: string }> = [];
let failure: Error | null = null;

mock.module('../lib/summarize-with-openai.js', {
  namedExports: {
    summarizeWithOpenAI: async (text: string, language: string) => {
      calls.push({ text, language });
      if (failure) throw failure;
      return result;
    },
  },
});

function request(body: string) {
  return new Request('http://localhost/api/summarize', {
    method: 'POST',
    body,
  });
}

async function post(body: string) {
  // Загружаем маршрут после подмены модуля, не вызывая настоящую модель.
  const { POST } = await import('../app/api/summarize/route');
  return POST(request(body));
}

test('returns a result for valid input', async () => {
  const response = await post(JSON.stringify({ text: '  Текст встречи  ' }));

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), result);
  assert.deepEqual(calls, [{ text: '  Текст встречи  ', language: 'ru' }]);
});

test('passes the selected interface language to the model', async () => {
  calls.length = 0;
  const response = await post(JSON.stringify({ text: 'ssds', language: 'en' }));

  assert.equal(response.status, 200);
  assert.deepEqual(calls, [{ text: 'ssds', language: 'en' }]);
});

test('rejects invalid input without calling the model', async () => {
  calls.length = 0;
  for (const body of [
    '{',
    'null',
    '[]',
    '{}',
    '{"text":42}',
    '{"text":"   "}',
    '{"text":"ssds","language":"fr"}',
    '{"text":"ssds","language":null}',
  ]) {
    const response = await post(body);
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).error, 'string');
  }
  assert.deepEqual(calls, []);
});

test('returns a safe error and logs only non-sensitive failure categories', async (t) => {
  const log = t.mock.method(console, 'error', () => {});
  const secret = 'SECRET_TEXT_AND_KEY';
  const cases = [
    {
      error: new APIError(429, { message: secret }, secret, new Headers()),
      expected: ['[summarize] OpenAI request failed', { status: 429 }],
      status: 429,
    },
    {
      error: new APIError(
        429,
        { message: secret, code: 'rate_limit_exceeded' },
        secret,
        new Headers(),
      ),
      expected: ['[summarize] OpenAI request failed', { status: 429 }],
      status: 429,
    },
    {
      error: new APIError(
        429,
        { message: secret, code: 'credit_balance_exhausted' },
        secret,
        new Headers(),
      ),
      expected: ['[summarize] OpenAI request failed', { status: 429 }],
      status: 429,
    },
    {
      error: new APIError(500, { message: secret }, secret, new Headers()),
      expected: ['[summarize] OpenAI request failed', { status: 500 }],
      status: 502,
    },
    {
      error: new OpenAIError(secret),
      expected: ['[summarize] OpenAI client failed'],
      status: 502,
    },
    {
      error: new Error(secret),
      expected: ['[summarize] Processing failed'],
      status: 502,
    },
  ];

  for (const item of cases) {
    failure = item.error;
    const response = await post(JSON.stringify({ text: secret }));
    assert.equal(response.status, item.status);
    assert.deepEqual(await response.json(), {
      error: 'Не удалось сформировать резюме. Попробуйте ещё раз.',
    });
    assert.deepEqual(log.mock.calls.at(-1)?.arguments, item.expected);
    assert.equal(
      JSON.stringify(log.mock.calls.at(-1)?.arguments).includes(secret),
      false,
    );
  }
});
