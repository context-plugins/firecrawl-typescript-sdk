import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type7Schema, type Type7 } from "./type7.js";
import { viewportSchema, type Viewport } from "./viewport.js";

export type Screenshot = {
  type: Type7;
  fullPage?: boolean;
  quality?: number;
  viewport?: Viewport;
};

export const screenshotSchema: Schema<Screenshot> = s.object<Screenshot>({
  type: type7Schema,
  fullPage: s.optional(s.boolean()),
  quality: s.optional(s.number()),
  viewport: s.optional(s.lazy(() => viewportSchema)),
});
