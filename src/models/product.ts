import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type11Schema, type Type11 } from "./type11.js";

export type Product = {
  type: Type11;
};

export const productSchema: Schema<Product> = s.object<Product>({
  type: type11Schema,
});
