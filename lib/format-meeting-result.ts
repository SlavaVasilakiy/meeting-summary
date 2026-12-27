import type { MeetingResult } from '../types/meeting';

function formatTaskLines(task: MeetingResult['tasks'][number]): string[] {
  const lines = [
    task.action,
    `Ответственный: ${task.assignee.value ?? 'Не назначен'}`,
  ];

  if (task.assignee.options.length > 0) {
    lines.push(`Варианты: ${task.assignee.options.join(', ')}`);
  }
  lines.push(`Срок: ${task.deadline.value ?? 'Не определён'}`);
  if (task.deadline.options.length > 0) {
    lines.push(`Варианты: ${task.deadline.options.join(', ')}`);
    if (task.deadline.value === null) {
      lines.push('Окончательное решение не принято');
    }
  }

  return lines;
}

export function formatTask(task: MeetingResult['tasks'][number]): string {
  return formatTaskLines(task).join('\n');
}

export function formatMeetingResult(result: MeetingResult): string {
  const lines = ['Резюме встречи', result.summary, '', 'Задачи'];

  if (result.tasks.length === 0) {
    lines.push('Задачи не выявлены');
  }

  for (const task of result.tasks) {
    const [action, ...details] = formatTaskLines(task);
    lines.push(`- ${action}`, ...details.map((line) => `  ${line}`));
  }

  if (result.openQuestions.length > 0) {
    lines.push(
      '',
      'Открытые вопросы',
      ...result.openQuestions.map((question) => `- ${question}`),
    );
  }

  if (result.suggestions.length > 0) {
    lines.push(
      '',
      'Предложения',
      ...result.suggestions.map((suggestion) => `- ${suggestion}`),
    );
  }

  return lines.join('\n');
}
