import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Product = {
  type: "product";
};

export const productSchema: Schema<Product> = s.object<Product>({
  type: s.literal("product"),
});
