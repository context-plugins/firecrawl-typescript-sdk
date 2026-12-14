import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Crawl404ErrorCancelCrawl = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawl404ErrorCancelCrawlSchema: Schema<Crawl404ErrorCancelCrawl> =
  s.object<Crawl404ErrorCancelCrawl>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
