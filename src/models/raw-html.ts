import { s, type Schema } from "../core/index.js";
import { type4Schema, type Type4 } from "./type4.js";

export type RawHtml = {
  type: Type4;
};

export const rawHtmlSchema: Schema<RawHtml> = s.object<RawHtml>({
  type: type4Schema,
});
