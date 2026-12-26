import type { FromSchema } from "json-schema-to-ts";
import type { meetingResultSchema } from "../lib/meeting-result-schema";

export type MeetingResult = FromSchema<typeof meetingResultSchema>;
