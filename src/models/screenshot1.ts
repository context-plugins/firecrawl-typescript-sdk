import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { viewportSchema, type Viewport } from "./viewport.js";

export type Screenshot1 = {
  type: "screenshot";
  fullPage?: boolean;
  quality?: number;
  viewport?: Viewport;
};

export const screenshot1Schema: Schema<Screenshot1> = s.object<Screenshot1>({
  type: s.literal("screenshot"),
  fullPage: s.optional(s.boolean()),
  quality: s.optional(s.number()),
  viewport: s.optional(s.lazy(() => viewportSchema)),
});
