import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Font families by role. */
export type FontFamilies = {
  /** Primary font family. */
  primary?: string;
  /** Heading font family. */
  heading?: string;
  /** Code/monospace font family. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fontFamiliesSchema: Schema<FontFamilies> = s.object<FontFamilies>(
  {
    primary: s.optional(s.string()),
    heading: s.optional(s.string()),
    code: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
