import { exampleMeetingResult } from "../examples/meeting-result";
import type { MeetingResult } from "../types/meeting";

// Временная имитация обработки до подключения серверного API.
export function mockSummarizeMeeting(): Promise<MeetingResult> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(exampleMeetingResult), 1000);
  });
}
