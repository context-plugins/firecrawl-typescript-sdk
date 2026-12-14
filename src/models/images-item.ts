import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImagesItem = {
  /** Image URL. */
  url: string;
  /** Alternative text for the image. */
  alt?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imagesItemSchema: Schema<ImagesItem> = s.object<ImagesItem>(
  {
    url: s.string(),
    alt: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
