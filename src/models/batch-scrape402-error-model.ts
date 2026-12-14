import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchScrape402ErrorModel = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchScrape402ErrorModelSchema: Schema<BatchScrape402ErrorModel> =
  s.object<BatchScrape402ErrorModel>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
