import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { event1Schema, type Event1 } from "./event1.js";

/** A webhook specification object. */
export type Webhook1 = {
  /**
   * The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page
   * crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The
   * response will be the same as the `/scrape` endpoint.
   */
  url: string;
  /** Headers to send to the webhook URL. */
  headers?: Record<string, string>;
  /** Custom metadata that will be included in all webhook payloads for this crawl */
  metadata?: Record<string, unknown>;
  /** Type of events that should be sent to the webhook URL. (default: all) */
  events?: Event1[];
};

export const webhook1Schema: Schema<Webhook1> = s.object<Webhook1>({
  url: s.string(),
  headers: s.optional(s.record(s.string(), s.string())),
  metadata: s.optional(s.record(s.string(), s.unknown())),
  events: s.optional(s.array(s.lazy(() => event1Schema))),
});
