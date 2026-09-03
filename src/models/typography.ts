import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { fontFamiliesSchema, type FontFamilies } from "./font-families.js";
import { fontSizesSchema, type FontSizes } from "./font-sizes.js";
import { fontWeightsSchema, type FontWeights } from "./font-weights.js";
import { lineHeightsSchema, type LineHeights } from "./line-heights.js";

export type Typography = {
  fontFamilies?: FontFamilies;
  fontSizes?: FontSizes;
  fontWeights?: FontWeights;
  lineHeights?: LineHeights;
};

export const typographySchema: Schema<Typography> = s.object<Typography>({
  fontFamilies: s.optional(s.lazy(() => fontFamiliesSchema)),
  fontSizes: s.optional(s.lazy(() => fontSizesSchema)),
  fontWeights: s.optional(s.lazy(() => fontWeightsSchema)),
  lineHeights: s.optional(s.lazy(() => lineHeightsSchema)),
});
