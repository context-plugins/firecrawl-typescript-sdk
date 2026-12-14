import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeImages = {
  Images: "images",
} as const;
export type TypeImages = (typeof TypeImages)[keyof typeof TypeImages] | (string & {});

export const typeImagesSchema: EnumSchema<TypeImages> = s.enumOf<TypeImages>(TypeImages);
