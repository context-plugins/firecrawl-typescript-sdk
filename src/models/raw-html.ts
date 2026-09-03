import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type RawHtml = {
  type: "rawHtml";
};

export const rawHtmlSchema: Schema<RawHtml> = s.object<RawHtml>({
  type: s.literal("rawHtml"),
});
