import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { Format, formatSchema } from "./format.js";
import { type27Schema, type Type27 } from "./type27.js";

export type GeneratePdf = {
  /**
   * Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the
   * response.
   */
  type: Type27;
  /** The page size of the resulting PDF @default Format.Letter */
  format?: Format;
  /** Whether to generate the PDF in landscape orientation @default false */
  landscape?: boolean;
  /** The scale multiplier of the resulting PDF @default 1 */
  scale?: number;
};

export const generatePdfSchema: Schema<GeneratePdf> = s.object<GeneratePdf>({
  type: type27Schema,
  format: s.defaulted(formatSchema, Format.Letter),
  landscape: s.defaulted(s.boolean(), false),
  scale: s.defaulted(s.float64(), 1),
});
