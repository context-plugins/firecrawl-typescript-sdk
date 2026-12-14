import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlActive402ErrorGetActiveCrawls = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlActive402ErrorGetActiveCrawlsSchema: Schema<CrawlActive402ErrorGetActiveCrawls> =
  s.object<CrawlActive402ErrorGetActiveCrawls>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
