import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Extract500ErrorExtractData = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extract500ErrorExtractDataSchema: Schema<Extract500ErrorExtractData> =
  s.object<Extract500ErrorExtractData>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
