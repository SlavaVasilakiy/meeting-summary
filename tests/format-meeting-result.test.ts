import assert from 'node:assert/strict';
import test from 'node:test';
import {
  exampleAssignedTask,
  exampleChangedDeadline,
  exampleMeetingResult,
  exampleMeetingWithoutTasks,
  exampleOpenQuestionOnly,
  exampleReleaseAndTasks,
  exampleSuggestionOnly,
  exampleTaskWithQuestionAndSuggestion,
  exampleUnassignedTask,
  exampleUnresolvedAssigneeAndDeadline,
  exampleUnresolvedDeadline,
} from '../examples/meeting-result';
import { formatMeetingResult, formatTask } from '../lib/format-meeting-result';

const singleTaskCases = [
  {
    name: 'copies an assigned person and a relative deadline',
    result: exampleAssignedTask,
    expected: ['Отправить смету', 'Ответственный: Оля', 'Срок: к пятнице'],
  },
  {
    name: 'copies explicit fallbacks when no person or deadline is set',
    result: exampleUnassignedTask,
    expected: [
      'Обновить список клиентов',
      'Ответственный: Не назначен',
      'Срок: Не определён',
    ],
  },
  {
    name: 'copies unassigned alternatives without claiming a decision',
    result: exampleMeetingResult,
    expected: [
      'Подготовить макет',
      'Ответственный: Не назначен',
      'Варианты: Аня, Борис',
      'Срок: Не определён',
    ],
  },
  {
    name: 'copies the agreed deadline after it was changed',
    result: exampleChangedDeadline,
    expected: [
      'Подготовить макет',
      'Ответственный: Не назначен',
      'Срок: пятницу',
    ],
  },
  {
    name: 'copies unresolved deadline options and their status',
    result: exampleUnresolvedDeadline,
    expected: [
      'Подготовить макет',
      'Ответственный: Не назначен',
      'Срок: Не определён',
      'Варианты: к среде, к пятнице',
      'Окончательное решение не принято',
    ],
  },
];

for (const { name, result, expected } of singleTaskCases) {
  test(name, () => {
    assert.equal(formatTask(result.tasks[0]), expected.join('\n'));
  });
}

test('copies one unresolved task with its assignee and deadline options', () => {
  assert.equal(
    formatTask(exampleUnresolvedAssigneeAndDeadline.tasks[0]),
    [
      'Подготовить макет',
      'Ответственный: Не назначен',
      'Варианты: Аня, Борис',
      'Срок: Не определён',
      'Варианты: к среде, к пятнице',
      'Окончательное решение не принято',
    ].join('\n'),
  );
});

test('copies the same task details in the complete result', () => {
  assert.equal(
    formatMeetingResult(exampleUnresolvedAssigneeAndDeadline),
    [
      'Резюме встречи',
      'Исполнитель и срок подготовки макета пока не согласованы.',
      '',
      'Задачи',
      '- Подготовить макет',
      '  Ответственный: Не назначен',
      '  Варианты: Аня, Борис',
      '  Срок: Не определён',
      '  Варианты: к среде, к пятнице',
      '  Окончательное решение не принято',
    ].join('\n'),
  );
});

test('copies a clear message when there are no tasks', () => {
  assert.equal(
    formatMeetingResult(exampleMeetingWithoutTasks),
    [
      'Резюме встречи',
      'Прошлый релиз прошёл спокойно.',
      '',
      'Задачи',
      'Задачи не выявлены',
    ].join('\n'),
  );
});

test('copies an assigned task, open questions and suggestions', () => {
  assert.equal(
    formatMeetingResult(exampleTaskWithQuestionAndSuggestion),
    [
      'Резюме встречи',
      'Борис проверит форму; выбор тарифа открыт, предложена тёмная тема.',
      '',
      'Задачи',
      '- Проверить форму',
      '  Ответственный: Борис',
      '  Срок: Не определён',
      '',
      'Открытые вопросы',
      '- Какой тариф выбрать?',
      '',
      'Предложения',
      '- Добавить тёмную тему',
    ].join('\n'),
  );
});

test('copies separate tasks without assigning them the project deadline', () => {
  assert.equal(
    formatMeetingResult(exampleReleaseAndTasks),
    [
      'Резюме встречи',
      'Релиз запланирован на пятницу; Аня сделает макет, Борис проверит форму.',
      '',
      'Задачи',
      '- Сделать макет',
      '  Ответственный: Аня',
      '  Срок: Не определён',
      '- Проверить форму',
      '  Ответственный: Борис',
      '  Срок: Не определён',
    ].join('\n'),
  );
});

test('copies an open question without inventing a suggestion or task', () => {
  assert.equal(
    formatMeetingResult(exampleOpenQuestionOnly),
    [
      'Резюме встречи',
      'Выбор тарифа для проекта отложен.',
      '',
      'Задачи',
      'Задачи не выявлены',
      '',
      'Открытые вопросы',
      '- Какой тариф выбрать для проекта?',
    ].join('\n'),
  );
});

test('copies a suggestion without inventing an open question or task', () => {
  assert.equal(
    formatMeetingResult(exampleSuggestionOnly),
    [
      'Резюме встречи',
      'Предложили переделать дашборд.',
      '',
      'Задачи',
      'Задачи не выявлены',
      '',
      'Предложения',
      '- Переделать дашборд',
    ].join('\n'),
  );
});

test('uses English labels while preserving the source-language task details', () => {
  assert.equal(
    formatTask(exampleUnresolvedAssigneeAndDeadline.tasks[0], 'en'),
    [
      'Подготовить макет',
      'Assignee: Not assigned',
      'Options: Аня, Борис',
      'Deadline: Not specified',
      'Options: к среде, к пятнице',
      'Final decision has not been made',
    ].join('\n'),
  );
});

test('copies English headings and fallbacks without translating generated content', () => {
  assert.equal(
    formatMeetingResult(exampleOpenQuestionOnly, 'en'),
    [
      'Meeting summary',
      'Выбор тарифа для проекта отложен.',
      '',
      'Tasks',
      'No tasks identified',
      '',
      'Open questions',
      '- Какой тариф выбрать для проекта?',
    ].join('\n'),
  );
});
