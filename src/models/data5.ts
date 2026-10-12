import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Data5 = {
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
};

export const data5Schema: Schema<Data5> = s.object<Data5>({
  remainingCredits: s.optional(s.float64()),
  planCredits: s.optional(s.float64()),
  billingPeriodStart: s.optionalNullable(s.dateTime()),
  billingPeriodEnd: s.optionalNullable(s.dateTime()),
});
