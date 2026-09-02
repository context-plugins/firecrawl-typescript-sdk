import { s, type Schema } from "../core/index.js";
import { variantSchema, type Variant } from "./variant.js";

export type Product1 = {
  title: string;
  brand?: string;
  category?: string;
  url: string;
  description?: string;
  variants: Variant[];
};

export const product1Schema: Schema<Product1> = s.object<Product1>({
  title: s.string(),
  brand: s.optional(s.string()),
  category: s.optional(s.string()),
  url: s.string(),
  description: s.optional(s.string()),
  variants: s.array(s.lazy(() => variantSchema)),
});
