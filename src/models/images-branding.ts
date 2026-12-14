import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Brand images. */
export type ImagesBranding = {
  /** Logo image URL. */
  logo?: string;
  /** Favicon URL. */
  favicon?: string;
  /** Open Graph image URL. */
  ogImage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imagesBrandingSchema: Schema<ImagesBranding> = s.object<ImagesBranding>(
  {
    logo: s.optional(s.string()),
    favicon: s.optional(s.string()),
    ogImage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
