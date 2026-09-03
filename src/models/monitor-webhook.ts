import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type MonitorWebhook = {
  url: string;
  headers?: Record<string, string>;
  metadata?: Record<string, unknown>;
  events?: Event[];
};

export const monitorWebhookSchema: Schema<MonitorWebhook> = s.object<MonitorWebhook>({
  url: s.string(),
  headers: s.optional(s.record(s.string(), s.string())),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  events: s.optional(s.array(s.lazy(() => eventSchema))),
});
