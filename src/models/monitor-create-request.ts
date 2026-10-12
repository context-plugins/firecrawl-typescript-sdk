import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { monitorNotificationSchema, type MonitorNotification } from "./monitor-notification.js";
import { monitorScheduleSchema, type MonitorSchedule } from "./monitor-schedule.js";
import { monitorWebhookSchema, type MonitorWebhook } from "./monitor-webhook.js";
import { monitorTargetSchema, type MonitorTarget } from "./unions/monitor-target.js";

export type MonitorCreateRequest = {
  name: string;
  /** Schedule for monitor checks. Provide either `cron` or `text`. */
  schedule: MonitorSchedule;
  /** Webhook destination for monitor page and check completion events. */
  webhook?: MonitorWebhook;
  notification?: MonitorNotification;
  targets: MonitorTarget[];
  /** @default 30 */
  retentionDays?: number;
  /**
   * Plain-language goal used to judge whether changed pages are meaningful. If provided and
   * `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any
   * target is a `search` target, unless `judgeEnabled` is `false`.
   */
  goal?: string | null;
  /** Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run. */
  judgeEnabled?: boolean;
};

export const monitorCreateRequestSchema: Schema<MonitorCreateRequest> = s.object<MonitorCreateRequest>({
  name: s.string(),
  schedule: monitorScheduleSchema,
  webhook: s.optional(s.lazy(() => monitorWebhookSchema)),
  notification: s.optional(s.lazy(() => monitorNotificationSchema)),
  targets: s.array(s.lazy(() => monitorTargetSchema)),
  retentionDays: s.defaulted(s.int(), 30),
  goal: s.optionalNullable(s.string()),
  judgeEnabled: s.optional(s.boolean()),
});
