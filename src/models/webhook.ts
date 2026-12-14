import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventWebhookSchema, type EventWebhook } from "./event-webhook.js";

/** A webhook specification object. */
export type Webhook = {
  /**
   * The URL to send the webhook to. This will trigger for batch scrape started
   * (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is
   * completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the
   * `/scrape` endpoint.
   */
  url: string;
  /** Headers to send to the webhook URL. */
  headers?: Record<string, string>;
  /** Custom metadata that will be included in all webhook payloads for this crawl */
  metadata?: Record<string, unknown>;
  /** Type of events that should be sent to the webhook URL. (default: all) */
  events?: EventWebhook[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSchema: Schema<Webhook> = s.object<Webhook>(
  {
    url: s.string(),
    headers: s.optional(s.record(s.string(), s.string())),
    metadata: s.optional(s.record(s.string(), s.unknown())),
    events: s.optional(s.array(s.lazy(() => eventWebhookSchema))),
  },
  { additionalProperties: s.json() },
);
