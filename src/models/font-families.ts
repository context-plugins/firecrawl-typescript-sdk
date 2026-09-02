import { s, type Schema } from "../core/index.js";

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
