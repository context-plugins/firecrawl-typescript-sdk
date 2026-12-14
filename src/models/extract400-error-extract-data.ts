import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Extract400ErrorExtractData = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extract400ErrorExtractDataSchema: Schema<Extract400ErrorExtractData> =
  s.object<Extract400ErrorExtractData>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
