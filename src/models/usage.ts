import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Usage = {
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageSchema: Schema<Usage> = s.object<Usage>(
  {
    inputTokens: s.optional(s.int()),
    outputTokens: s.optional(s.int()),
    totalTokens: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
