import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

/** Webhook destination for monitor page and check completion events. */
export type MonitorWebhook = {
  /** The URL to send monitor webhooks to. */
  url: string;
  /** Headers to send to the webhook URL. */
  headers?: Record<string, string>;
  /** Custom metadata included in webhook payloads. */
  metadata?: Record<string, unknown>;
  /** Monitor webhook events to receive. Defaults to all monitor events. */
  events?: Event[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const monitorWebhookProperties: s.Shape<MonitorWebhook> = {
  url: s.string(),
  headers: s.optional(s.record(s.string(), s.string())),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  events: s.optional(s.array(s.lazy(() => eventSchema))),
};

export const monitorWebhookInternalSchema: Schema<MonitorWebhook> = s.object<MonitorWebhook>(
  monitorWebhookProperties,
  { additionalProperties: s.json() },
);

export const monitorWebhookSchema: Schema<MonitorWebhook> = s.lazySchema(() =>
  s.object<MonitorWebhook>(
    {
      ...monitorWebhookProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
