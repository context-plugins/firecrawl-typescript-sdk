import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type FontFamilies = {
  primary?: string;
  heading?: string;
  code?: string;
};

export const fontFamiliesSchema: Schema<FontFamilies> = s.object<FontFamilies>({
  primary: s.optional(s.string()),
  heading: s.optional(s.string()),
  code: s.optional(s.string()),
});
