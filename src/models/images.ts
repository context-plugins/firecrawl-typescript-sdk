import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Images = {
  type: "images";
};

export const imagesSchema: Schema<Images> = s.object<Images>({
  type: s.literal("images"),
});
