import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { monitorNotificationSchema, type MonitorNotification } from "./monitor-notification.js";
import { monitorScheduleSchema, type MonitorSchedule } from "./monitor-schedule.js";
import { monitorWebhookSchema, type MonitorWebhook } from "./monitor-webhook.js";
import { monitorTargetSchema, type MonitorTarget } from "./unions/monitor-target.js";

export type MonitorCreateRequest = {
  name: string;
  schedule: MonitorSchedule;
  webhook?: MonitorWebhook;
  notification?: MonitorNotification;
  targets: MonitorTarget[];
  retentionDays?: number;
  goal?: string | null;
  judgeEnabled?: boolean;
};

export const monitorCreateRequestSchema: Schema<MonitorCreateRequest> = s.object<MonitorCreateRequest>({
  name: s.string(),
  schedule: monitorScheduleSchema,
  webhook: s.optional(s.lazy(() => monitorWebhookSchema)),
  notification: s.optional(s.lazy(() => monitorNotificationSchema)),
  targets: s.array(s.lazy(() => monitorTargetSchema)),
  retentionDays: s.optional(s.number()),
  goal: s.optionalNullable(s.string()),
  judgeEnabled: s.optional(s.boolean()),
});
