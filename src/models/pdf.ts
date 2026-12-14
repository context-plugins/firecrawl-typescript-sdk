import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typePdfSchema, type TypePdf } from "./type-pdf.js";

export type Pdf = {
  type: TypePdf;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pdfSchema: Schema<Pdf> = s.object<Pdf>(
  {
    type: typePdfSchema,
  },
  { additionalProperties: s.json() },
);
