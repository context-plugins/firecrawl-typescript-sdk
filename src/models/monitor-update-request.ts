import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { monitorNotificationSchema, type MonitorNotification } from "./monitor-notification.js";
import { monitorScheduleSchema, type MonitorSchedule } from "./monitor-schedule.js";
import { monitorWebhookSchema, type MonitorWebhook } from "./monitor-webhook.js";
import { statusSchema, type Status } from "./status.js";
import { monitorTargetSchema, type MonitorTarget } from "./unions/monitor-target.js";

/** Partial monitor update payload. Include at least one field. */
export type MonitorUpdateRequest = {
  name?: string;
  /** Schedule for monitor checks. Provide either `cron` or `text`. */
  schedule?: MonitorSchedule;
  /** Webhook destination for monitor page and check completion events. */
  webhook?: MonitorWebhook;
  notification?: MonitorNotification;
  targets?: MonitorTarget[];
  retentionDays?: number;
  /**
   * Plain-language goal used to judge whether changed pages are meaningful. If provided and
   * `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any
   * target is a `search` target, unless `judgeEnabled` is `false`.
   */
  goal?: string | null;
  /** Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run. */
  judgeEnabled?: boolean;
  status?: Status;
};

export const monitorUpdateRequestSchema: Schema<MonitorUpdateRequest> = s.object<MonitorUpdateRequest>({
  name: s.optional(s.string()),
  schedule: s.optional(s.lazy(() => monitorScheduleSchema)),
  webhook: s.optional(s.lazy(() => monitorWebhookSchema)),
  notification: s.optional(s.lazy(() => monitorNotificationSchema)),
  targets: s.optional(s.array(s.lazy(() => monitorTargetSchema))),
  retentionDays: s.optional(s.int()),
  goal: s.optionalNullable(s.string()),
  judgeEnabled: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => statusSchema)),
});
