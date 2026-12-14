import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors402Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrapeErrors402ErrorSchema: Schema<BatchScrapeErrors402Error> =
  s.object<BatchScrapeErrors402Error>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
