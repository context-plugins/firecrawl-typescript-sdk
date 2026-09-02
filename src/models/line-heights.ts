import { s, type Schema } from "../core/index.js";

export type LineHeights = {
  heading?: string;
  body?: string;
};

export const lineHeightsSchema: Schema<LineHeights> = s.object<LineHeights>({
  heading: s.optional(s.string()),
  body: s.optional(s.string()),
});
