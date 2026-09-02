import { s, type Schema } from "../core/index.js";

export type MonitorSchedule = {
  cron?: string;
  text?: string;
  timezone?: string;
};

export const monitorScheduleSchema: Schema<MonitorSchedule> = s.object<MonitorSchedule>({
  cron: s.optional(s.string()),
  text: s.optional(s.string()),
  timezone: s.optional(s.string()),
});
