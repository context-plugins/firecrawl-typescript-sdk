import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCancelledSchema, type StatusCancelled } from "./status-cancelled.js";

export type CrawlResponseCancelCrawl = {
  status?: StatusCancelled;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlResponseCancelCrawlSchema: Schema<CrawlResponseCancelCrawl> =
  s.object<CrawlResponseCancelCrawl>(
    {
      status: s.optional(s.lazy(() => statusCancelledSchema)),
    },
    { additionalProperties: s.json() },
  );
