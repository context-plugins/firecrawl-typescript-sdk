import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Schedule for monitor checks. Provide either `cron` or `text`. */
export type MonitorSchedule = {
  /** Five-field cron expression. Minimum interval is 5 minutes. */
  cron?: string;
  /**
   * Natural language schedule. Supported examples include `every 30 minutes`, `every 15 minutes
   * starting at :07`, `hourly`, `every 2 hours`, `daily`, `daily at 9:00`, `daily at 9am`, `daily
   * at 5:30 PM`, and `weekly`.
   */
  text?: string;
  /** IANA timezone for the schedule. @default "UTC" */
  timezone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monitorScheduleSchema: Schema<MonitorSchedule> = s.object<MonitorSchedule>(
  {
    cron: s.optional(s.string()),
    text: s.optional(s.string()),
    timezone: s.defaulted(s.string(), "UTC"),
  },
  { additionalProperties: s.json() },
);
