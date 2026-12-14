import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeHtml = {
  Html: "html",
} as const;
export type TypeHtml = (typeof TypeHtml)[keyof typeof TypeHtml] | (string & {});

export const typeHtmlSchema: EnumSchema<TypeHtml> = s.enumOf<TypeHtml>(TypeHtml);
