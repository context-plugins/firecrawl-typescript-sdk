import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type20Schema, type Type20 } from "./type20.js";
import { viewportSchema, type Viewport } from "./viewport.js";

export type Screenshot1 = {
  /** Take a screenshot. The links will be in the response's `actions.screenshots` array. */
  type: Type20;
  /**
   * Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current
   * viewport.
   *
   * @default false
   */
  fullPage?: boolean;
  /** The quality of the screenshot, from 1 to 100. 100 is the highest quality. */
  quality?: number;
  viewport?: Viewport;
};

export const screenshot1Schema: Schema<Screenshot1> = s.object<Screenshot1>({
  type: type20Schema,
  fullPage: s.defaulted(s.boolean(), false),
  quality: s.optional(s.int()),
  viewport: s.optional(s.lazy(() => viewportSchema)),
});
