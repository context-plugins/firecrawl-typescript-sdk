import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataTeamTokenUsageResponse = {
  /** Number of tokens remaining for the team */
  remainingTokens?: number;
  /** Number of tokens in the plan. This does not include coupon tokens. */
  planTokens?: number;
  /** Start date of the current billing period. */
  billingPeriodStart?: Date | null;
  /** End date of the current billing period. */
  billingPeriodEnd?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTeamTokenUsageResponseSchema: Schema<DataTeamTokenUsageResponse> =
  s.object<DataTeamTokenUsageResponse>(
    {
      remainingTokens: s.optional(s.float64()),
      planTokens: s.optional(s.float64()),
      billingPeriodStart: s.optionalNullable(s.dateTime()),
      billingPeriodEnd: s.optionalNullable(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
