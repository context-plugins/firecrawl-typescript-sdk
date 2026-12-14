import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrape404Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrape404ErrorSchema: Schema<BatchScrape404Error> = s.object<BatchScrape404Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
