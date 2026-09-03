import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { monitorNotificationSchema, type MonitorNotification } from "./monitor-notification.js";
import { monitorScheduleSchema, type MonitorSchedule } from "./monitor-schedule.js";
import { monitorWebhookSchema, type MonitorWebhook } from "./monitor-webhook.js";
import { statusSchema, type Status } from "./status.js";
import { monitorTargetSchema, type MonitorTarget } from "./unions/monitor-target.js";

export type MonitorUpdateRequest = {
  name?: string;
  schedule?: MonitorSchedule;
  webhook?: MonitorWebhook;
  notification?: MonitorNotification;
  targets?: MonitorTarget[];
  retentionDays?: number;
  goal?: string | null;
  judgeEnabled?: boolean;
  status?: Status;
};

export const monitorUpdateRequestSchema: Schema<MonitorUpdateRequest> = s.object<MonitorUpdateRequest>({
  name: s.optional(s.string()),
  schedule: s.optional(s.lazy(() => monitorScheduleSchema)),
  webhook: s.optional(s.lazy(() => monitorWebhookSchema)),
  notification: s.optional(s.lazy(() => monitorNotificationSchema)),
  targets: s.optional(s.array(s.lazy(() => monitorTargetSchema))),
  retentionDays: s.optional(s.number()),
  goal: s.optionalNullable(s.string()),
  judgeEnabled: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => statusSchema)),
});
