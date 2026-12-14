import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeHighlights = {
  Highlights: "highlights",
} as const;
export type TypeHighlights = (typeof TypeHighlights)[keyof typeof TypeHighlights] | (string & {});

export const typeHighlightsSchema: EnumSchema<TypeHighlights> = s.enumOf<TypeHighlights>(TypeHighlights);
