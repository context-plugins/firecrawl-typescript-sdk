import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type20Schema, type Type20 } from "./type20.js";
import { viewportSchema, type Viewport } from "./viewport.js";

export type Screenshot1 = {
  type: Type20;
  fullPage?: boolean;
  quality?: number;
  viewport?: Viewport;
};

export const screenshot1Schema: Schema<Screenshot1> = s.object<Screenshot1>({
  type: type20Schema,
  fullPage: s.optional(s.boolean()),
  quality: s.optional(s.number()),
  viewport: s.optional(s.lazy(() => viewportSchema)),
});
