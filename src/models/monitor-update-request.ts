import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  monitorNotificationInternalSchema,
  monitorNotificationSchema,
  type MonitorNotification,
} from "./monitor-notification.js";
import { monitorScheduleSchema, type MonitorSchedule } from "./monitor-schedule.js";
import {
  monitorWebhookInternalSchema,
  monitorWebhookSchema,
  type MonitorWebhook,
} from "./monitor-webhook.js";
import { statusSchema, type Status } from "./status.js";
import {
  monitorTargetInternalSchema,
  monitorTargetSchema,
  type MonitorTarget,
} from "./unions/monitor-target.js";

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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorUpdateRequestProperties: s.Shape<MonitorUpdateRequest> = {
  name: s.optional(s.string()),
  schedule: s.optional(s.lazy(() => monitorScheduleSchema)),
  webhook: s.optional(s.lazy(() => monitorWebhookInternalSchema)),
  notification: s.optional(s.lazy(() => monitorNotificationInternalSchema)),
  targets: s.optional(s.array(s.lazy(() => monitorTargetInternalSchema))),
  retentionDays: s.optional(s.int()),
  goal: s.optionalNullable(s.string()),
  judgeEnabled: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => statusSchema)),
};

export const monitorUpdateRequestInternalSchema: Schema<MonitorUpdateRequest> =
  s.object<MonitorUpdateRequest>(monitorUpdateRequestProperties, { additionalProperties: s.json() });

export const monitorUpdateRequestSchema: Schema<MonitorUpdateRequest> = s.lazySchema(() =>
  s.object<MonitorUpdateRequest>(
    {
      ...monitorUpdateRequestProperties,
      name: s.optional(s.string().check(s.maxLength(256))),
      webhook: s.optional(s.lazy(() => monitorWebhookSchema)),
      notification: s.optional(s.lazy(() => monitorNotificationSchema)),
      targets: s.optional(s.array(s.lazy(() => monitorTargetSchema)).check(s.minLength(1), s.maxLength(50))),
      retentionDays: s.optional(s.int().check(s.gte(1), s.lte(365))),
      goal: s.optionalNullable(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
