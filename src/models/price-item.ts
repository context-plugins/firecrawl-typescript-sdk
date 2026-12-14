import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The price of the item. */
export type PriceItem = {
  /** The numeric price amount. */
  amount: number;
  /** The ISO 4217 currency code (e.g. 'USD'). */
  currency?: string;
  /** The price formatted for display (e.g. '$7.99'). */
  formatted?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceItemSchema: Schema<PriceItem> = s.object<PriceItem>(
  {
    amount: s.float64(),
    currency: s.optional(s.string()),
    formatted: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
