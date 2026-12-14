import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Agent429Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agent429ErrorSchema: Schema<Agent429Error> = s.object<Agent429Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
