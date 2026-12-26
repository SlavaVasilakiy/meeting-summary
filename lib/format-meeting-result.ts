import type { MeetingResult } from "../types/meeting";

export function formatMeetingResult(result: MeetingResult): string {
  const lines = ["Резюме встречи", result.summary, "", "Задачи"];

  if (result.tasks.length === 0) {
    lines.push("Задачи не выявлены");
  }

  for (const task of result.tasks) {
    lines.push(`- ${task.action}`);
    lines.push(`  Ответственный: ${task.assignee.value ?? "Не назначен"}`);
    if (task.assignee.options.length > 0) {
      lines.push(`  Варианты: ${task.assignee.options.join(", ")}`);
    }
    lines.push(`  Срок: ${task.deadline.value ?? "Не определён"}`);
    if (task.deadline.options.length > 0) {
      lines.push(`  Варианты: ${task.deadline.options.join(", ")}`);
      if (task.deadline.value === null) {
        lines.push("  Окончательное решение не принято");
      }
    }
  }

  if (result.openQuestions.length > 0) {
    lines.push("", "Открытые вопросы", ...result.openQuestions.map((question) => `- ${question}`));
  }

  if (result.suggestions.length > 0) {
    lines.push("", "Предложения", ...result.suggestions.map((suggestion) => `- ${suggestion}`));
  }

  return lines.join("\n");
}
