import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ModeParser, modeParserSchema } from "./mode-parser.js";
import { typePdfSchema, type TypePdf } from "./type-pdf.js";

export type Parser = {
  type: TypePdf;
  /**
   * PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto"
   * (default): attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR
   * parsing on every page.
   *
   * @default ModeParser.Auto
   */
  mode?: ModeParser;
  /** Maximum number of pages to parse from the PDF. Must be a positive integer up to 10000. */
  maxPages?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const parserProperties: s.Shape<Parser> = {
  type: typePdfSchema,
  mode: s.defaulted(modeParserSchema, ModeParser.Auto),
  maxPages: s.optional(s.int()),
};

export const parserInternalSchema: Schema<Parser> = s.object<Parser>(parserProperties, {
  additionalProperties: s.json(),
});

export const parserSchema: Schema<Parser> = s.lazySchema(() =>
  s.object<Parser>(
    {
      ...parserProperties,
      maxPages: s.optional(s.int().check(s.gte(1), s.lte(10000))),
    },
    { additionalProperties: s.json() },
  ),
);
