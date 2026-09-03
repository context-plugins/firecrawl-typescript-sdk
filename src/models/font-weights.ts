import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type FontWeights = {
  light?: number;
  regular?: number;
  medium?: number;
  bold?: number;
};

export const fontWeightsSchema: Schema<FontWeights> = s.object<FontWeights>({
  light: s.optional(s.number()),
  regular: s.optional(s.number()),
  medium: s.optional(s.number()),
  bold: s.optional(s.number()),
});
