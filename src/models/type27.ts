import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the
 * response.
 */
export const Type27 = {
  Pdf: "pdf",
} as const;
export type Type27 = (typeof Type27)[keyof typeof Type27] | (string & {});

export const type27Schema: EnumSchema<Type27> = s.enumOf<Type27>(Type27);
