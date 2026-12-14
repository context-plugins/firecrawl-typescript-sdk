import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlActive429ErrorGetActiveCrawls = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlActive429ErrorGetActiveCrawlsSchema: Schema<CrawlActive429ErrorGetActiveCrawls> =
  s.object<CrawlActive429ErrorGetActiveCrawls>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
