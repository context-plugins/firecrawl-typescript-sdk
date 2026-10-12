import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Font weight definitions. */
export type FontWeights = {
  light?: number;
  regular?: number;
  medium?: number;
  bold?: number;
};

export const fontWeightsSchema: Schema<FontWeights> = s.object<FontWeights>({
  light: s.optional(s.int()),
  regular: s.optional(s.int()),
  medium: s.optional(s.int()),
  bold: s.optional(s.int()),
});
