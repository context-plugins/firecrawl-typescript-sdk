import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeamCreditUsage500ErrorGetCreditUsage = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamCreditUsage500ErrorGetCreditUsageSchema: Schema<TeamCreditUsage500ErrorGetCreditUsage> =
  s.object<TeamCreditUsage500ErrorGetCreditUsage>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
