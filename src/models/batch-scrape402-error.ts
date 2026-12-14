import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrape402Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrape402ErrorSchema: Schema<BatchScrape402Error> = s.object<BatchScrape402Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
