import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrape500Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrape500ErrorSchema: Schema<BatchScrape500Error> = s.object<BatchScrape500Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
