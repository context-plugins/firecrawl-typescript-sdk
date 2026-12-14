import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Font weight definitions. */
export type FontWeights = {
  light?: number;
  regular?: number;
  medium?: number;
  bold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fontWeightsSchema: Schema<FontWeights> = s.object<FontWeights>(
  {
    light: s.optional(s.int()),
    regular: s.optional(s.int()),
    medium: s.optional(s.int()),
    bold: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
