import Ajv from 'ajv';
import type { MeetingResult } from '../types/meeting';
import { meetingResultSchema } from './meeting-result-schema';

const validateMeetingResult = new Ajv().compile<MeetingResult>(
  meetingResultSchema,
);
const invalidResultMessage = 'Модель вернула результат неверного формата.';

export function parseMeetingResult(text: string): MeetingResult {
  let result: unknown;

  try {
    result = JSON.parse(text) as unknown;
  } catch {
    throw new Error(invalidResultMessage);
  }

  if (!validateMeetingResult(result)) {
    throw new Error(invalidResultMessage);
  }

  for (const task of result.tasks) {
    if (task.assignee.value?.trim() === '') task.assignee.value = null;
    if (task.deadline.value?.trim() === '') task.deadline.value = null;
  }

  return result;
}
