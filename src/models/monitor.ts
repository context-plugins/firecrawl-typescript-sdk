import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  monitorNotificationInternalSchema,
  monitorNotificationSchema,
  type MonitorNotification,
} from "./monitor-notification.js";
import { monitorSummarySchema, type MonitorSummary } from "./monitor-summary.js";
import {
  monitorWebhookInternalSchema,
  monitorWebhookSchema,
  type MonitorWebhook,
} from "./monitor-webhook.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import { statusMonitorSchema, type StatusMonitor } from "./status-monitor.js";
import {
  monitorTargetInternalSchema,
  monitorTargetSchema,
  type MonitorTarget,
} from "./unions/monitor-target.js";

export type Monitor = {
  id?: string;
  name?: string;
  status?: StatusMonitor;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorProperties: s.Shape<Monitor> = {
  id: s.optional(s.string()),
  name: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusMonitorSchema)),
  schedule: s.optional(s.lazy(() => scheduleSchema)),
  nextRunAt: s.optionalNullable(s.dateTime()),
  lastRunAt: s.optionalNullable(s.dateTime()),
  currentCheckId: s.optionalNullable(s.string()),
  targets: s.optional(s.array(s.lazy(() => monitorTargetInternalSchema))),
  webhook: s.optional(s.lazy(() => monitorWebhookInternalSchema)),
  notification: s.optional(s.lazy(() => monitorNotificationInternalSchema)),
  retentionDays: s.optional(s.int()),
  estimatedCreditsPerMonth: s.optionalNullable(s.int()),
  lastCheckSummary: s.optional(s.lazy(() => monitorSummarySchema)),
  goal: s.optionalNullable(s.string()),
  judgeEnabled: s.optional(s.boolean()),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
};

export const monitorInternalSchema: Schema<Monitor> = s.object<Monitor>(monitorProperties, {
  additionalProperties: s.json(),
});

export const monitorSchema: Schema<Monitor> = s.lazySchema(() =>
  s.object<Monitor>(
    {
      ...monitorProperties,
      targets: s.optional(s.array(s.lazy(() => monitorTargetSchema))),
      webhook: s.optional(s.lazy(() => monitorWebhookSchema)),
      notification: s.optional(s.lazy(() => monitorNotificationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
