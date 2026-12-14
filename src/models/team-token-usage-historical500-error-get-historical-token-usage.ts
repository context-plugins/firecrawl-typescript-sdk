import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TeamTokenUsageHistorical500ErrorGetHistoricalTokenUsage = {
  success?: boolean;
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamTokenUsageHistorical500ErrorGetHistoricalTokenUsageSchema: Schema<TeamTokenUsageHistorical500ErrorGetHistoricalTokenUsage> =
  s.object<TeamTokenUsageHistorical500ErrorGetHistoricalTokenUsage>(
    {
      success: s.optional(s.boolean()),
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
