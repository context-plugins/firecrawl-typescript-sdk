import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Search500Error = {
  success?: boolean;
  code?: string;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const search500ErrorSchema: Schema<Search500Error> = s.object<Search500Error>(
  {
    success: s.optional(s.boolean()),
    code: s.optional(s.string()),
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
