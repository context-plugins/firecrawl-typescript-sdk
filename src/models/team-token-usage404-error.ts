import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeamTokenUsage404Error = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamTokenUsage404ErrorSchema: Schema<TeamTokenUsage404Error> = s.object<TeamTokenUsage404Error>(
  {
    success: s.optional(s.boolean()),
    error: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
