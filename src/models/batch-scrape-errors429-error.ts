import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors429Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrapeErrors429ErrorSchema: Schema<BatchScrapeErrors429Error> =
  s.object<BatchScrapeErrors429Error>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
