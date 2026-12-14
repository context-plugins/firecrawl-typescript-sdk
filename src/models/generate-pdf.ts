import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Format, formatSchema } from "./format.js";
import { typeGeneratePdfSchema, type TypeGeneratePdf } from "./type-generate-pdf.js";

export type GeneratePdf = {
  /**
   * Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the
   * response.
   */
  type: TypeGeneratePdf;
  /** The page size of the resulting PDF @default Format.Letter */
  format?: Format;
  /** Whether to generate the PDF in landscape orientation @default false */
  landscape?: boolean;
  /** The scale multiplier of the resulting PDF @default 1 */
  scale?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generatePdfSchema: Schema<GeneratePdf> = s.object<GeneratePdf>(
  {
    type: typeGeneratePdfSchema,
    format: s.defaulted(formatSchema, Format.Letter),
    landscape: s.defaulted(s.boolean(), false),
    scale: s.defaulted(s.float64(), 1),
  },
  { additionalProperties: s.json() },
);
