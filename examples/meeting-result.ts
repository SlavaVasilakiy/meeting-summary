import type { MeetingResult } from "../types/meeting";

// «Макет поручим Ане или Борису, пока не решили».
export const exampleMeetingResult: MeetingResult = {
  summary: "Обсудили поручение макета Ане или Борису, но окончательное решение не принято.",
  tasks: [
    {
      action: "Подготовить макет",
      assignee: { value: null, options: ["Аня", "Борис"] },
      deadline: { value: null, options: [] },
    },
  ],
  openQuestions: [],
  suggestions: [],
};

// «Оля отправит смету к пятнице».
export const exampleAssignedTask: MeetingResult = {
  summary: "Оля отправит смету к пятнице.",
  tasks: [
    {
      action: "Отправить смету",
      assignee: { value: "Оля", options: [] },
      deadline: { value: "к пятнице", options: [] },
    },
  ],
  openQuestions: [],
  suggestions: [],
};

// «Список клиентов нужно обновить».
export const exampleUnassignedTask: MeetingResult = {
  summary: "Список клиентов нужно обновить.",
  tasks: [
    {
      action: "Обновить список клиентов",
      assignee: { value: null, options: [] },
      deadline: { value: null, options: [] },
    },
  ],
  openQuestions: [],
  suggestions: [],
};

// «Релиз в пятницу. Аня сделает макет, Борис проверит форму».
export const exampleReleaseAndTasks: MeetingResult = {
  summary: "Релиз запланирован на пятницу; Аня сделает макет, Борис проверит форму.",
  tasks: [
    {
      action: "Сделать макет",
      assignee: { value: "Аня", options: [] },
      deadline: { value: null, options: [] },
    },
    {
      action: "Проверить форму",
      assignee: { value: "Борис", options: [] },
      deadline: { value: null, options: [] },
    },
  ],
  openQuestions: [],
  suggestions: [],
};

// «Макет к среде. Нет, согласовали пятницу».
export const exampleChangedDeadline: MeetingResult = {
  summary: "Срок подготовки макета изменили со среды на пятницу.",
  tasks: [
    {
      action: "Подготовить макет",
      assignee: { value: null, options: [] },
      deadline: { value: "пятницу", options: [] },
    },
  ],
  openQuestions: [],
  suggestions: [],
};

// «Макет к среде или к пятнице? Решим позже».
export const exampleUnresolvedDeadline: MeetingResult = {
  summary: "Срок подготовки макета пока не согласован.",
  tasks: [
    {
      action: "Подготовить макет",
      assignee: { value: null, options: [] },
      deadline: { value: null, options: ["к среде", "к пятнице"] },
    },
  ],
  openQuestions: [],
  suggestions: [],
};

// «Может, переделаем дашборд».
export const exampleSuggestionOnly: MeetingResult = {
  summary: "Предложили переделать дашборд.",
  tasks: [],
  openQuestions: [],
  suggestions: ["Переделать дашборд"],
};

// «Прошлый релиз прошёл спокойно. Новых поручений не было».
export const exampleMeetingWithoutTasks: MeetingResult = {
  summary: "Прошлый релиз прошёл спокойно.",
  tasks: [],
  openQuestions: [],
  suggestions: [],
};

// «Какой тариф выберем для проекта? Решим позже».
export const exampleOpenQuestionOnly: MeetingResult = {
  summary: "Выбор тарифа для проекта отложен.",
  tasks: [],
  openQuestions: ["Какой тариф выбрать для проекта?"],
  suggestions: [],
};

// «Борис проверит форму. Какой тариф выбрать? Можно добавить тёмную тему».
export const exampleTaskWithQuestionAndSuggestion: MeetingResult = {
  summary: "Борис проверит форму; выбор тарифа открыт, предложена тёмная тема.",
  tasks: [
    {
      action: "Проверить форму",
      assignee: { value: "Борис", options: [] },
      deadline: { value: null, options: [] },
    },
  ],
  openQuestions: ["Какой тариф выбрать?"],
  suggestions: ["Добавить тёмную тему"],
};

// «Макет поручим Ане или Борису к среде или к пятнице. Ни исполнитель, ни срок пока не согласованы».
export const exampleUnresolvedAssigneeAndDeadline: MeetingResult = {
  summary: "Исполнитель и срок подготовки макета пока не согласованы.",
  tasks: [
    {
      action: "Подготовить макет",
      assignee: { value: null, options: ["Аня", "Борис"] },
      deadline: { value: null, options: ["к среде", "к пятнице"] },
    },
  ],
  openQuestions: [],
  suggestions: [],
};
