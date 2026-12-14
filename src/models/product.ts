import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeProductSchema, type TypeProduct } from "./type-product.js";

export type Product = {
  type: TypeProduct;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productSchema: Schema<Product> = s.object<Product>(
  {
    type: typeProductSchema,
  },
  { additionalProperties: s.json() },
);
