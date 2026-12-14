import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Search408ErrorSearchAndScrape = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const search408ErrorSearchAndScrapeSchema: Schema<Search408ErrorSearchAndScrape> =
  s.object<Search408ErrorSearchAndScrape>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
