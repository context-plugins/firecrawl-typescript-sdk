import { s, type Schema } from "../core/index.js";

export type FontSizes = {
  h1?: string;
  h2?: string;
  h3?: string;
  body?: string;
};

export const fontSizesSchema: Schema<FontSizes> = s.object<FontSizes>({
  h1: s.optional(s.string()),
  h2: s.optional(s.string()),
  h3: s.optional(s.string()),
  body: s.optional(s.string()),
});
