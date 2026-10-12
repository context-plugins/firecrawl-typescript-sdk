import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The current price of the variant. */
export type Price = {
  /** The numeric price amount. */
  amount: number;
  /** The ISO 4217 currency code (e.g. 'USD'). */
  currency?: string;
  /** The price formatted for display (e.g. '$199.99'). */
  formatted?: string;
};

export const priceSchema: Schema<Price> = s.object<Price>({
  amount: s.float64(),
  currency: s.optional(s.string()),
  formatted: s.optional(s.string()),
});
