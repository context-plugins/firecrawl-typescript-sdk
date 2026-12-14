import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypePdf = {
  Pdf: "pdf",
} as const;
export type TypePdf = (typeof TypePdf)[keyof typeof TypePdf] | (string & {});

export const typePdfSchema: EnumSchema<TypePdf> = s.enumOf<TypePdf>(TypePdf);
