import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrapeErrors500ErrorGetBatchScrapeErrors = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrapeErrors500ErrorGetBatchScrapeErrorsSchema: Schema<BatchScrapeErrors500ErrorGetBatchScrapeErrors> =
  s.object<BatchScrapeErrors500ErrorGetBatchScrapeErrors>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
