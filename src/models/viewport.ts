import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Viewport = {
  /** The width of the viewport in pixels */
  width: number;
  /** The height of the viewport in pixels */
  height: number;
};

export const viewportSchema: Schema<Viewport> = s.object<Viewport>({
  width: s.int(),
  height: s.int(),
});
