import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the
 * response.
 */
export const TypeGeneratePdf = {
  Pdf: "pdf",
} as const;
export type TypeGeneratePdf = (typeof TypeGeneratePdf)[keyof typeof TypeGeneratePdf] | (string & {});

export const typeGeneratePdfSchema: EnumSchema<TypeGeneratePdf> = s.enumOf<TypeGeneratePdf>(TypeGeneratePdf);
