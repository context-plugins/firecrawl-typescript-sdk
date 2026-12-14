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
import {
  monitorTargetInternalSchema,
  monitorTargetSchema,
  type MonitorTarget,
} from "./unions/monitor-target.js";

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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorCreateRequestProperties: s.Shape<MonitorCreateRequest> = {
  name: s.string(),
  schedule: monitorScheduleSchema,
  webhook: s.optional(s.lazy(() => monitorWebhookInternalSchema)),
  notification: s.optional(s.lazy(() => monitorNotificationInternalSchema)),
  targets: s.array(s.lazy(() => monitorTargetInternalSchema)),
  retentionDays: s.defaulted(s.int(), 30),
  goal: s.optionalNullable(s.string()),
  judgeEnabled: s.optional(s.boolean()),
};

export const monitorCreateRequestInternalSchema: Schema<MonitorCreateRequest> =
  s.object<MonitorCreateRequest>(monitorCreateRequestProperties, { additionalProperties: s.json() });

export const monitorCreateRequestSchema: Schema<MonitorCreateRequest> = s.lazySchema(() =>
  s.object<MonitorCreateRequest>(
    {
      ...monitorCreateRequestProperties,
      name: s.string().check(s.maxLength(256)),
      webhook: s.optional(s.lazy(() => monitorWebhookSchema)),
      notification: s.optional(s.lazy(() => monitorNotificationSchema)),
      targets: s.array(s.lazy(() => monitorTargetSchema)).check(s.minLength(1), s.maxLength(50)),
      retentionDays: s.defaulted(s.int().check(s.gte(1), s.lte(365)), 30),
      goal: s.optionalNullable(s.string().check(s.maxLength(2000))),
    },
    { additionalProperties: s.json() },
  ),
);
