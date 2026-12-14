import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Agent402Error = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agent402ErrorSchema: Schema<Agent402Error> = s.object<Agent402Error>(
  {
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
