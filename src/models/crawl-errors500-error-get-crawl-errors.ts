import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlErrors500ErrorGetCrawlErrors = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlErrors500ErrorGetCrawlErrorsSchema: Schema<CrawlErrors500ErrorGetCrawlErrors> =
  s.object<CrawlErrors500ErrorGetCrawlErrors>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
