import type { MeetingResult } from '../types/meeting';
import { translations, type Language } from './translations';

function formatTaskLines(
  task: MeetingResult['tasks'][number],
  language: Language,
): string[] {
  const t = translations[language];
  const lines = [
    task.action,
    `${t.assignee}: ${task.assignee.value ?? t.unassigned}`,
  ];

  if (task.assignee.options.length > 0) {
    lines.push(`${t.options}: ${task.assignee.options.join(', ')}`);
  }
  lines.push(`${t.deadline}: ${task.deadline.value ?? t.noDeadline}`);
  if (task.deadline.options.length > 0) {
    lines.push(`${t.options}: ${task.deadline.options.join(', ')}`);
    if (task.deadline.value === null) {
      lines.push(t.notDecided);
    }
  }

  return lines;
}

export function formatTask(
  task: MeetingResult['tasks'][number],
  language: Language = 'ru',
): string {
  return formatTaskLines(task, language).join('\n');
}

export function formatMeetingResult(
  result: MeetingResult,
  language: Language = 'ru',
): string {
  const t = translations[language];
  const lines: string[] = [t.resultTitle, result.summary, '', t.tasks];

  if (result.tasks.length === 0) {
    lines.push(t.noTasks);
  }

  for (const task of result.tasks) {
    const [action, ...details] = formatTaskLines(task, language);
    lines.push(`- ${action}`, ...details.map((line) => `  ${line}`));
  }

  if (result.openQuestions.length > 0) {
    lines.push(
      '',
      t.questions,
      ...result.openQuestions.map((question) => `- ${question}`),
    );
  }

  if (result.suggestions.length > 0) {
    lines.push(
      '',
      t.suggestions,
      ...result.suggestions.map((suggestion) => `- ${suggestion}`),
    );
  }

  return lines.join('\n');
}
