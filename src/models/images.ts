import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type6Schema, type Type6 } from "./type6.js";

export type Images = {
  type: Type6;
};

export const imagesSchema: Schema<Images> = s.object<Images>({
  type: type6Schema,
});
