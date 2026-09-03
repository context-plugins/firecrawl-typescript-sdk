import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Images2 = {
  logo?: string;
  favicon?: string;
  ogImage?: string;
};

export const images2Schema: Schema<Images2> = s.object<Images2>({
  logo: s.optional(s.string()),
  favicon: s.optional(s.string()),
  ogImage: s.optional(s.string()),
});
