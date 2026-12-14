import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrape404ErrorCancelBatchScrape = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrape404ErrorCancelBatchScrapeSchema: Schema<BatchScrape404ErrorCancelBatchScrape> =
  s.object<BatchScrape404ErrorCancelBatchScrape>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
