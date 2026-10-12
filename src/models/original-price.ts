import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** The original (pre-discount) price of the variant. */
export type OriginalPrice = {
  /** The numeric price amount. */
  amount: number;
  /** The ISO 4217 currency code (e.g. 'USD'). */
  currency?: string;
  /** The price formatted for display (e.g. '$249.99'). */
  formatted?: string;
};

export const originalPriceSchema: Schema<OriginalPrice> = s.object<OriginalPrice>({
  amount: s.float64(),
  currency: s.optional(s.string()),
  formatted: s.optional(s.string()),
});
