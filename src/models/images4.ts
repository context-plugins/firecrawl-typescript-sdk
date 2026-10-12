import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Images4 = {
  /** Image URL. */
  url: string;
  /** Alternative text for the image. */
  alt?: string | null;
};

export const images4Schema: Schema<Images4> = s.object<Images4>({
  url: s.string(),
  alt: s.optionalNullable(s.string()),
});
