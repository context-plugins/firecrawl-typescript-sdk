import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Html = {
  type: "html";
};

export const htmlSchema: Schema<Html> = s.object<Html>({
  type: s.literal("html"),
});
