import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  periodTeamTokenUsageHistoricalResponseSchema,
  type PeriodTeamTokenUsageHistoricalResponse,
} from "./period-team-token-usage-historical-response.js";

export type TeamTokenUsageHistoricalResponse = {
  success?: boolean;
  periods?: PeriodTeamTokenUsageHistoricalResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamTokenUsageHistoricalResponseSchema: Schema<TeamTokenUsageHistoricalResponse> =
  s.object<TeamTokenUsageHistoricalResponse>(
    {
      success: s.optional(s.boolean()),
      periods: s.optional(s.array(s.lazy(() => periodTeamTokenUsageHistoricalResponseSchema))),
    },
    { additionalProperties: s.json() },
  );
