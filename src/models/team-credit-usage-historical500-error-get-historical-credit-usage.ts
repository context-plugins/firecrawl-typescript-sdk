import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeamCreditUsageHistorical500ErrorGetHistoricalCreditUsage = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamCreditUsageHistorical500ErrorGetHistoricalCreditUsageSchema: Schema<TeamCreditUsageHistorical500ErrorGetHistoricalCreditUsage> =
  s.object<TeamCreditUsageHistorical500ErrorGetHistoricalCreditUsage>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
