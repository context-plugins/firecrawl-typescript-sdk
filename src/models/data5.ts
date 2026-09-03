import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Data5 = {
  remainingCredits?: number;
  planCredits?: number;
  billingPeriodStart?: Date | null;
  billingPeriodEnd?: Date | null;
};

export const data5Schema: Schema<Data5> = s.object<Data5>({
  remainingCredits: s.optional(s.number()),
  planCredits: s.optional(s.number()),
  billingPeriodStart: s.optionalNullable(s.dateTime()),
  billingPeriodEnd: s.optionalNullable(s.dateTime()),
});
