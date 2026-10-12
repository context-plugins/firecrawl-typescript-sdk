import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Brand images. */
export type Images2 = {
  /** Logo image URL. */
  logo?: string;
  /** Favicon URL. */
  favicon?: string;
  /** Open Graph image URL. */
  ogImage?: string;
};

export const images2Schema: Schema<Images2> = s.object<Images2>({
  logo: s.optional(s.string()),
  favicon: s.optional(s.string()),
  ogImage: s.optional(s.string()),
});
