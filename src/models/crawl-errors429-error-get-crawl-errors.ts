import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlErrors429ErrorGetCrawlErrors = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlErrors429ErrorGetCrawlErrorsSchema: Schema<CrawlErrors429ErrorGetCrawlErrors> =
  s.object<CrawlErrors429ErrorGetCrawlErrors>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
