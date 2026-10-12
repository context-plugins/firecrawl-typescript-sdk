import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { originalPriceSchema, type OriginalPrice } from "./original-price.js";

/** Sale/discount information for the variant, present when the variant is discounted. */
export type Sale = {
  /** The original (pre-discount) price of the variant. */
  originalPrice: OriginalPrice;
};

export const saleSchema: Schema<Sale> = s.object<Sale>({
  originalPrice: originalPriceSchema,
});
