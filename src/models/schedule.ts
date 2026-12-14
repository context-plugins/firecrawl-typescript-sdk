import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Schedule = {
  cron?: string;
  timezone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>(
  {
    cron: s.optional(s.string()),
    timezone: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
