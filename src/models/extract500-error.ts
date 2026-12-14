import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Extract500Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extract500ErrorSchema: Schema<Extract500Error> = s.object<Extract500Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
