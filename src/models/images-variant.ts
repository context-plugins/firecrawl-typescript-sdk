import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImagesVariant = {
  /** Image URL. */
  url: string;
  /** Alternative text for the image. */
  alt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imagesVariantSchema: Schema<ImagesVariant> = s.object<ImagesVariant>(
  {
    url: s.string(),
    alt: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
