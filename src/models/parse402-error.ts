import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Parse402Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parse402ErrorSchema: Schema<Parse402Error> = s.object<Parse402Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
