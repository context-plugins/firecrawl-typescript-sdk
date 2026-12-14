import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Line height values for different text types. */
export type LineHeights = {
  heading?: string;
  body?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineHeightsSchema: Schema<LineHeights> = s.object<LineHeights>(
  {
    heading: s.optional(s.string()),
    body: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
