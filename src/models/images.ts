import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeImagesSchema, type TypeImages } from "./type-images.js";

export type Images = {
  type: TypeImages;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imagesSchema: Schema<Images> = s.object<Images>(
  {
    type: typeImagesSchema,
  },
  { additionalProperties: s.json() },
);
