const decisionSchema = {
  type: "object",
  properties: {
    value: { type: ["string", "null"] },
    options: { type: "array", items: { type: "string" } },
  },
  required: ["value", "options"],
  additionalProperties: false,
} as const;

export const meetingResultSchema = {
  type: "object",
  properties: {
    summary: { type: "string" },
    tasks: {
      type: "array",
      items: {
        type: "object",
        properties: {
          action: { type: "string" },
          assignee: decisionSchema,
          deadline: decisionSchema,
        },
        required: ["action", "assignee", "deadline"],
        additionalProperties: false,
      },
    },
    openQuestions: { type: "array", items: { type: "string" } },
    suggestions: { type: "array", items: { type: "string" } },
  },
  required: ["summary", "tasks", "openQuestions", "suggestions"],
  additionalProperties: false,
} as const;
