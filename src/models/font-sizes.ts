import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Font sizes for different text levels. */
export type FontSizes = {
  h1?: string;
  h2?: string;
  h3?: string;
  body?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fontSizesSchema: Schema<FontSizes> = s.object<FontSizes>(
  {
    h1: s.optional(s.string()),
    h2: s.optional(s.string()),
    h3: s.optional(s.string()),
    body: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
