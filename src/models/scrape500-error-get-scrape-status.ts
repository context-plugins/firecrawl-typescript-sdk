import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scrape500ErrorGetScrapeStatus = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrape500ErrorGetScrapeStatusSchema: Schema<Scrape500ErrorGetScrapeStatus> =
  s.object<Scrape500ErrorGetScrapeStatus>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
