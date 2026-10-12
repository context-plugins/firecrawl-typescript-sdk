import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The price of the item. */
export type Price1 = {
  /** The numeric price amount. */
  amount: number;
  /** The ISO 4217 currency code (e.g. 'USD'). */
  currency?: string;
  /** The price formatted for display (e.g. '$7.99'). */
  formatted?: string;
};

export const price1Schema: Schema<Price1> = s.object<Price1>({
  amount: s.float64(),
  currency: s.optional(s.string()),
  formatted: s.optional(s.string()),
});
