import assert from "node:assert/strict";
import test from "node:test";
import { parseMeetingResult } from "../lib/parse-meeting-result";
import type { MeetingResult } from "../types/meeting";

const validResult: MeetingResult = {
  summary: "Обсудили макет.",
  tasks: [
    {
      action: "Подготовить макет",
      assignee: { value: null, options: ["Аня", "Борис"] },
      deadline: { value: "к пятнице", options: [] },
    },
  ],
  openQuestions: ["Какой тариф выбрать?"],
  suggestions: ["Добавить тёмную тему"],
};

test("accepts complete meeting results, including nulls and empty arrays", () => {
  assert.deepEqual(parseMeetingResult(JSON.stringify(validResult)), validResult);
  const emptyResult = { summary: "Без задач.", tasks: [], openQuestions: [], suggestions: [] };
  assert.deepEqual(parseMeetingResult(JSON.stringify(emptyResult)), emptyResult);
});

test("rejects malformed JSON without revealing its content", () => {
  assert.throws(
    () => parseMeetingResult('{"private text":'),
    { message: "Модель вернула результат неверного формата." },
  );
});

test("rejects missing, mistyped and additional fields at every level", () => {
  const task = validResult.tasks[0];
  const cases = [
    null,
    [],
    { ...validResult, summary: null },
    { ...validResult, tasks: {} },
    { ...validResult, openQuestions: [42] },
    { ...validResult, suggestions: null },
    { ...validResult, suggestions: undefined },
    { ...validResult, extra: "лишнее" },
    { ...validResult, tasks: [{ ...task, action: 42 }] },
    { ...validResult, tasks: [{ ...task, deadline: undefined }] },
    { ...validResult, tasks: [{ ...task, extra: "лишнее" }] },
    { ...validResult, tasks: [{ ...task, assignee: null }] },
    { ...validResult, tasks: [{ ...task, assignee: { value: 42, options: [] } }] },
    { ...validResult, tasks: [{ ...task, assignee: { value: null, options: [null] } }] },
    { ...validResult, tasks: [{ ...task, deadline: { value: null } }] },
    { ...validResult, tasks: [{ ...task, deadline: { value: null, options: [], extra: true } }] },
  ];

  for (const value of cases) {
    assert.throws(
      () => parseMeetingResult(JSON.stringify(value)),
      { message: "Модель вернула результат неверного формата." },
    );
  }
});
