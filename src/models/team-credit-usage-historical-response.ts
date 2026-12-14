import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { periodSchema, type Period } from "./period.js";

export type TeamCreditUsageHistoricalResponse = {
  success?: boolean;
  periods?: Period[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const teamCreditUsageHistoricalResponseSchema: Schema<TeamCreditUsageHistoricalResponse> =
  s.object<TeamCreditUsageHistoricalResponse>(
    {
      success: s.optional(s.boolean()),
      periods: s.optional(s.array(s.lazy(() => periodSchema))),
    },
    { additionalProperties: s.json() },
  );
