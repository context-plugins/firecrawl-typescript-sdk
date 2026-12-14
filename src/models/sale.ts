import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { originalPriceSchema, type OriginalPrice } from "./original-price.js";

/** Sale/discount information for the variant, present when the variant is discounted. */
export type Sale = {
  /** The original (pre-discount) price of the variant. */
  originalPrice: OriginalPrice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const saleSchema: Schema<Sale> = s.object<Sale>(
  {
    originalPrice: originalPriceSchema,
  },
  { additionalProperties: s.json() },
);
