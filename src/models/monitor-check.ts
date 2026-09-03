import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { monitorSummarySchema, type MonitorSummary } from "./monitor-summary.js";
import { status2Schema, type Status2 } from "./status2.js";
import { triggerSchema, type Trigger } from "./trigger.js";

export type MonitorCheck = {
  id?: string;
  monitorId?: string;
  status?: Status2;
  trigger?: Trigger;
  scheduledFor?: Date | null;
  startedAt?: Date | null;
  finishedAt?: Date | null;
  estimatedCredits?: number | null;
  reservedCredits?: number | null;
  actualCredits?: number | null;
  billingStatus?: string;
  summary?: MonitorSummary;
  targetResults?: string | null;
  notificationStatus?: Record<string, unknown> | null;
  error?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
};

export const monitorCheckSchema: Schema<MonitorCheck> = s.object<MonitorCheck>({
  id: s.optional(s.string()),
  monitorId: s.optional(s.string()),
  status: s.optional(s.lazy(() => status2Schema)),
  trigger: s.optional(s.lazy(() => triggerSchema)),
  scheduledFor: s.optionalNullable(s.dateTime()),
  startedAt: s.optionalNullable(s.dateTime()),
  finishedAt: s.optionalNullable(s.dateTime()),
  estimatedCredits: s.optionalNullable(s.number()),
  reservedCredits: s.optionalNullable(s.number()),
  actualCredits: s.optionalNullable(s.number()),
  billingStatus: s.optional(s.string()),
  summary: s.optional(s.lazy(() => monitorSummarySchema)),
  targetResults: s.optionalNullable(s.string()),
  notificationStatus: s.optionalNullable(s.record(s.string(), s.unknown())),
  error: s.optionalNullable(s.string()),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
});
