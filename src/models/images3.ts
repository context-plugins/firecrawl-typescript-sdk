import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Images3 = {
  /** Image URL. */
  url: string;
  /** Alternative text for the image. */
  alt?: string;
};

export const images3Schema: Schema<Images3> = s.object<Images3>({
  url: s.string(),
  alt: s.optional(s.string()),
});
