import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeamTokenUsage404ErrorGetTokenUsage = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamTokenUsage404ErrorGetTokenUsageSchema: Schema<TeamTokenUsage404ErrorGetTokenUsage> =
  s.object<TeamTokenUsage404ErrorGetTokenUsage>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
