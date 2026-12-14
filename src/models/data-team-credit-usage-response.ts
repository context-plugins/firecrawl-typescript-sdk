import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataTeamCreditUsageResponse = {
  /** Number of credits remaining for the team */
  remainingCredits?: number;
  /**
   * Number of credits in the plan. This does not include coupon credits, credit packs, or auto
   * recharge credits.
   */
  planCredits?: number;
  /** Start date of the current billing period. */
  billingPeriodStart?: Date | null;
  /** End date of the current billing period. */
  billingPeriodEnd?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTeamCreditUsageResponseSchema: Schema<DataTeamCreditUsageResponse> =
  s.object<DataTeamCreditUsageResponse>(
    {
      remainingCredits: s.optional(s.float64()),
      planCredits: s.optional(s.float64()),
      billingPeriodStart: s.optionalNullable(s.dateTime()),
      billingPeriodEnd: s.optionalNullable(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
