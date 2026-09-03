import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { originalPriceSchema, type OriginalPrice } from "./original-price.js";

export type Sale = {
  originalPrice: OriginalPrice;
};

export const saleSchema: Schema<Sale> = s.object<Sale>({
  originalPrice: originalPriceSchema,
});
