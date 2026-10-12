import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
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
};

export const monitorWebhookSchema: Schema<MonitorWebhook> = s.object<MonitorWebhook>({
  url: s.string(),
  headers: s.optional(s.record(s.string(), s.string())),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  events: s.optional(s.array(s.lazy(() => eventSchema))),
});
