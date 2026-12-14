import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Extract400Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extract400ErrorSchema: Schema<Extract400Error> = s.object<Extract400Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
