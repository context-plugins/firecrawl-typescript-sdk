import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scrape402ErrorScrapeAndExtractFromUrl = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrape402ErrorScrapeAndExtractFromUrlSchema: Schema<Scrape402ErrorScrapeAndExtractFromUrl> =
  s.object<Scrape402ErrorScrapeAndExtractFromUrl>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
