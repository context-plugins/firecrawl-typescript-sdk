import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { monitorNotificationSchema, type MonitorNotification } from "./monitor-notification.js";
import { monitorSummarySchema, type MonitorSummary } from "./monitor-summary.js";
import { monitorWebhookSchema, type MonitorWebhook } from "./monitor-webhook.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import { status1Schema, type Status1 } from "./status1.js";
import { monitorTargetSchema, type MonitorTarget } from "./unions/monitor-target.js";

export type Monitor = {
  id?: string;
  name?: string;
  status?: Status1;
  schedule?: Schedule;
  nextRunAt?: Date | null;
  lastRunAt?: Date | null;
  currentCheckId?: string | null;
  targets?: MonitorTarget[];
  /** Webhook destination for monitor page and check completion events. */
  webhook?: MonitorWebhook;
  notification?: MonitorNotification;
  retentionDays?: number;
  /**
   * Upper-bound monthly credit estimate. When judging is enabled, actual usage may be lower because
   * judge credits are only charged for changed pages that are judged.
   */
  estimatedCreditsPerMonth?: number | null;
  lastCheckSummary?: MonitorSummary;
  goal?: string | null;
  judgeEnabled?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export const monitorSchema: Schema<Monitor> = s.object<Monitor>({
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  status: s.optional(s.lazy(() => status1Schema)),
  schedule: s.optional(s.lazy(() => scheduleSchema)),
  nextRunAt: s.optionalNullable(s.dateTime()),
  lastRunAt: s.optionalNullable(s.dateTime()),
  currentCheckId: s.optionalNullable(s.string()),
  targets: s.optional(s.array(s.lazy(() => monitorTargetSchema))),
  webhook: s.optional(s.lazy(() => monitorWebhookSchema)),
  notification: s.optional(s.lazy(() => monitorNotificationSchema)),
  retentionDays: s.optional(s.int()),
  estimatedCreditsPerMonth: s.optionalNullable(s.int()),
  lastCheckSummary: s.optional(s.lazy(() => monitorSummarySchema)),
  goal: s.optionalNullable(s.string()),
  judgeEnabled: s.optional(s.boolean()),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
});
