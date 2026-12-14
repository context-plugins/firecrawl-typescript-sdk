import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeRawHtml = {
  RawHtml: "rawHtml",
} as const;
export type TypeRawHtml = (typeof TypeRawHtml)[keyof typeof TypeRawHtml] | (string & {});

export const typeRawHtmlSchema: EnumSchema<TypeRawHtml> = s.enumOf<TypeRawHtml>(TypeRawHtml);
