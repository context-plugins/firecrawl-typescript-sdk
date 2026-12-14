import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  monitorCheckPageInternalSchema,
  monitorCheckPageSchema,
  type MonitorCheckPage,
} from "./monitor-check-page.js";
import { monitorSummarySchema, type MonitorSummary } from "./monitor-summary.js";
import { statusQueuedSchema, type StatusQueued } from "./status-queued.js";
import { triggerSchema, type Trigger } from "./trigger.js";

export type Data = {
  id?: string;
  monitorId?: string;
  status?: StatusQueued;
  trigger?: Trigger;
  scheduledFor?: Date | null;
  startedAt?: Date | null;
  finishedAt?: Date | null;
  /**
   * Upper-bound credits reserved for this check before Firecrawl knows how many pages changed and
   * require judging.
   */
  estimatedCredits?: number | null;
  reservedCredits?: number | null;
  /**
   * Final credits charged for this check after scrapes, crawls, and any changed-page judge calls
   * complete.
   */
  actualCredits?: number | null;
  billingStatus?: string;
  summary?: MonitorSummary;
  targetResults?: string | null;
  notificationStatus?: Record<string, unknown> | null;
  error?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
  pages?: MonitorCheckPage[];
  /** URL to fetch the next page of monitor check page results, if any. */
  next?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataProperties: s.Shape<Data> = {
  id: s.optional(s.string()),
  monitorId: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusQueuedSchema)),
  trigger: s.optional(s.lazy(() => triggerSchema)),
  scheduledFor: s.optionalNullable(s.dateTime()),
  startedAt: s.optionalNullable(s.dateTime()),
  finishedAt: s.optionalNullable(s.dateTime()),
  estimatedCredits: s.optionalNullable(s.int()),
  reservedCredits: s.optionalNullable(s.int()),
  actualCredits: s.optionalNullable(s.int()),
  billingStatus: s.optional(s.string()),
  summary: s.optional(s.lazy(() => monitorSummarySchema)),
  targetResults: s.optionalNullable(s.string()),
  notificationStatus: s.optionalNullable(s.record(s.string(), s.unknown())),
  error: s.optionalNullable(s.string()),
  createdAt: s.optional(s.dateTime()),
  updatedAt: s.optional(s.dateTime()),
  pages: s.optional(s.array(s.lazy(() => monitorCheckPageInternalSchema))),
  next: s.optionalNullable(s.string()),
};

export const dataInternalSchema: Schema<Data> = s.object<Data>(dataProperties, {
  additionalProperties: s.json(),
});

export const dataSchema: Schema<Data> = s.lazySchema(() =>
  s.object<Data>(
    {
      ...dataProperties,
      pages: s.optional(s.array(s.lazy(() => monitorCheckPageSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
