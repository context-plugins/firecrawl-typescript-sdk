import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { type7Schema, type Type7 } from "./type7.js";
import { viewportSchema, type Viewport } from "./viewport.js";

export type Screenshot = {
  type: Type7;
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

export const screenshotSchema: Schema<Screenshot> = s.object<Screenshot>({
  type: type7Schema,
  fullPage: s.defaulted(s.boolean(), false),
  quality: s.optional(s.int()),
  viewport: s.optional(s.lazy(() => viewportSchema)),
});
