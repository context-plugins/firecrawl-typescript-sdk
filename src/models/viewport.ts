import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Viewport = {
  width: number;
  height: number;
};

export const viewportSchema: Schema<Viewport> = s.object<Viewport>({
  width: s.number(),
  height: s.number(),
});
