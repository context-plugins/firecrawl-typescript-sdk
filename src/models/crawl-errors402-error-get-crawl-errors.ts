import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrawlErrors402ErrorGetCrawlErrors = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crawlErrors402ErrorGetCrawlErrorsSchema: Schema<CrawlErrors402ErrorGetCrawlErrors> =
  s.object<CrawlErrors402ErrorGetCrawlErrors>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
