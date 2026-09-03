import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type LineHeights = {
  heading?: string;
  body?: string;
};

export const lineHeightsSchema: Schema<LineHeights> = s.object<LineHeights>({
  heading: s.optional(s.string()),
  body: s.optional(s.string()),
});
