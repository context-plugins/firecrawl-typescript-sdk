import { s, type Schema } from "../core/index.js";
import { originalPriceSchema, type OriginalPrice } from "./original-price.js";

export type Sale = {
  originalPrice: OriginalPrice;
};

export const saleSchema: Schema<Sale> = s.object<Sale>({
  originalPrice: originalPriceSchema,
});
