import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Data6 = {
  remainingTokens?: number;
  planTokens?: number;
  billingPeriodStart?: Date | null;
  billingPeriodEnd?: Date | null;
};

export const data6Schema: Schema<Data6> = s.object<Data6>({
  remainingTokens: s.optional(s.number()),
  planTokens: s.optional(s.number()),
  billingPeriodStart: s.optionalNullable(s.dateTime()),
  billingPeriodEnd: s.optionalNullable(s.dateTime()),
});
