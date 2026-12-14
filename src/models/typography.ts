import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fontFamiliesSchema, type FontFamilies } from "./font-families.js";
import { fontSizesSchema, type FontSizes } from "./font-sizes.js";
import { fontWeightsSchema, type FontWeights } from "./font-weights.js";
import { lineHeightsSchema, type LineHeights } from "./line-heights.js";

/** Detailed typography information. */
export type Typography = {
  /** Font families by role. */
  fontFamilies?: FontFamilies;
  /** Font sizes for different text levels. */
  fontSizes?: FontSizes;
  /** Font weight definitions. */
  fontWeights?: FontWeights;
  /** Line height values for different text types. */
  lineHeights?: LineHeights;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typographySchema: Schema<Typography> = s.object<Typography>(
  {
    fontFamilies: s.optional(s.lazy(() => fontFamiliesSchema)),
    fontSizes: s.optional(s.lazy(() => fontSizesSchema)),
    fontWeights: s.optional(s.lazy(() => fontWeightsSchema)),
    lineHeights: s.optional(s.lazy(() => lineHeightsSchema)),
  },
  { additionalProperties: s.json() },
);
