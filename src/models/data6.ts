import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Data6 = {
  /** Number of tokens remaining for the team */
  remainingTokens?: number;
  /** Number of tokens in the plan. This does not include coupon tokens. */
  planTokens?: number;
  /** Start date of the current billing period. */
  billingPeriodStart?: Date | null;
  /** End date of the current billing period. */
  billingPeriodEnd?: Date | null;
};

export const data6Schema: Schema<Data6> = s.object<Data6>({
  remainingTokens: s.optional(s.float64()),
  planTokens: s.optional(s.float64()),
  billingPeriodStart: s.optionalNullable(s.dateTime()),
  billingPeriodEnd: s.optionalNullable(s.dateTime()),
});
