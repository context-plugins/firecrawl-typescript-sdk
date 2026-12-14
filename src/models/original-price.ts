import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The original (pre-discount) price of the variant. */
export type OriginalPrice = {
  /** The numeric price amount. */
  amount: number;
  /** The ISO 4217 currency code (e.g. 'USD'). */
  currency?: string;
  /** The price formatted for display (e.g. '$249.99'). */
  formatted?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const originalPriceSchema: Schema<OriginalPrice> = s.object<OriginalPrice>(
  {
    amount: s.float64(),
    currency: s.optional(s.string()),
    formatted: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
