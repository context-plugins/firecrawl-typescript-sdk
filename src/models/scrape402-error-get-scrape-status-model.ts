import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Scrape402ErrorGetScrapeStatusModel = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scrape402ErrorGetScrapeStatusModelSchema: Schema<Scrape402ErrorGetScrapeStatusModel> =
  s.object<Scrape402ErrorGetScrapeStatusModel>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
