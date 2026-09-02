import { s, type Schema } from "../core/index.js";

export type Viewport = {
  width: number;
  height: number;
};

export const viewportSchema: Schema<Viewport> = s.object<Viewport>({
  width: s.number(),
  height: s.number(),
});
