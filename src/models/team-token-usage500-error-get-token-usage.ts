import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeamTokenUsage500ErrorGetTokenUsage = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamTokenUsage500ErrorGetTokenUsageSchema: Schema<TeamTokenUsage500ErrorGetTokenUsage> =
  s.object<TeamTokenUsage500ErrorGetTokenUsage>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
