import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors500Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrapeErrors500ErrorSchema: Schema<BatchScrapeErrors500Error> =
  s.object<BatchScrapeErrors500Error>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
