import { s, type Schema } from "../core/index.js";

export type Schedule = {
  cron?: string;
  timezone?: string;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>({
  cron: s.optional(s.string()),
  timezone: s.optional(s.string()),
});
