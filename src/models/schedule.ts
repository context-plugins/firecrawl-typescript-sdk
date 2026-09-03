import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Schedule = {
  cron?: string;
  timezone?: string;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>({
  cron: s.optional(s.string()),
  timezone: s.optional(s.string()),
});
