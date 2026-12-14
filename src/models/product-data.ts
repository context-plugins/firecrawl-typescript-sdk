import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { variantSchema, type Variant } from "./variant.js";

/**
 * Product information extracted from the page if `product` is in `formats`. Includes title, brand,
 * category, description, and variants. Pricing, availability, and images live on each variant.
 */
export type ProductData = {
  /** The product title. */
  title: string;
  /** The product brand or manufacturer. */
  brand?: string;
  /**
   * The product category, optionally as a breadcrumb path (e.g. 'Electronics > Audio >
   * Headphones').
   */
  category?: string;
  /** The canonical URL of the product page. */
  url: string;
  /** The product description. */
  description?: string;
  /** Product variants (e.g. different colors or sizes). */
  variants: Variant[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productDataSchema: Schema<ProductData> = s.object<ProductData>(
  {
    title: s.string(),
    brand: s.optional(s.string()),
    category: s.optional(s.string()),
    url: s.string(),
    description: s.optional(s.string()),
    variants: s.array(s.lazy(() => variantSchema)),
  },
  { additionalProperties: s.json() },
);
