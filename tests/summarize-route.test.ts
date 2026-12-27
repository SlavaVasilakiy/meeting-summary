import assert from "node:assert/strict";
import { mock, test } from "node:test";

const result = { summary: "Обсудили макет.", tasks: [], openQuestions: [], suggestions: [] };
const calls: string[] = [];
let shouldFail = false;

mock.module("../lib/summarize-with-openai.js", {
  namedExports: {
    summarizeWithOpenAI: async (text: string) => {
      calls.push(text);
      if (shouldFail) throw new Error("Тестовые внутренние данные");
      return result;
    },
  },
});

function request(body: string) {
  return new Request("http://localhost/api/summarize", { method: "POST", body });
}

async function post(body: string) {
  // Загружаем маршрут после подмены модуля, не вызывая настоящую модель.
  const { POST } = await import("../app/api/summarize/route");
  return POST(request(body));
}

test("returns a result for valid input", async () => {
  const response = await post(JSON.stringify({ text: "  Текст встречи  " }));

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), result);
  assert.deepEqual(calls, ["  Текст встречи  "]);
});

test("rejects invalid input without calling the model", async () => {
  calls.length = 0;
  for (const body of ["{", "null", "[]", "{}", '{"text":42}', '{"text":"   "}']) {
    const response = await post(body);
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).error, "string");
  }
  assert.deepEqual(calls, []);
});

test("returns a safe error when the provider fails", async () => {
  shouldFail = true;
  const response = await post(JSON.stringify({ text: "Текст встречи" }));

  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), { error: "Не удалось сформировать итоги. Попробуйте ещё раз." });
});
