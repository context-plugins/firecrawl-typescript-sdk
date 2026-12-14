import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeProduct = {
  Product: "product",
} as const;
export type TypeProduct = (typeof TypeProduct)[keyof typeof TypeProduct] | (string & {});

export const typeProductSchema: EnumSchema<TypeProduct> = s.enumOf<TypeProduct>(TypeProduct);
