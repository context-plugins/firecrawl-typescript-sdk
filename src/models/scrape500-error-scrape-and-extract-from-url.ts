import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scrape500ErrorScrapeAndExtractFromUrl = {
  success?: boolean;
  code?: string;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrape500ErrorScrapeAndExtractFromUrlSchema: Schema<Scrape500ErrorScrapeAndExtractFromUrl> =
  s.object<Scrape500ErrorScrapeAndExtractFromUrl>(
    {
      success: s.optional(s.boolean()),
      code: s.optional(s.string()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
