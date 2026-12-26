export type MeetingResult = {
  summary: string;
  tasks: Array<{
    action: string;
    assignee: { value: string | null; options: string[] };
    deadline: { value: string | null; options: string[] };
  }>;
  openQuestions: string[];
  suggestions: string[];
};
