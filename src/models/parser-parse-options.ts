import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ModeParserParseOptions, modeParserParseOptionsSchema } from "./mode-parser-parse-options.js";
import { typePdfSchema, type TypePdf } from "./type-pdf.js";

export type ParserParseOptions = {
  type: TypePdf;
  /**
   * PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr":
   * OCR on every page.
   *
   * @default ModeParserParseOptions.Auto
   */
  mode?: ModeParserParseOptions;
  /** Maximum number of pages to parse from the PDF. */
  maxPages?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const parserParseOptionsProperties: s.Shape<ParserParseOptions> = {
  type: typePdfSchema,
  mode: s.defaulted(modeParserParseOptionsSchema, ModeParserParseOptions.Auto),
  maxPages: s.optional(s.int()),
};

export const parserParseOptionsInternalSchema: Schema<ParserParseOptions> = s.object<ParserParseOptions>(
  parserParseOptionsProperties,
  { additionalProperties: s.json() },
);

export const parserParseOptionsSchema: Schema<ParserParseOptions> = s.lazySchema(() =>
  s.object<ParserParseOptions>(
    {
      ...parserParseOptionsProperties,
      maxPages: s.optional(s.int().check(s.gte(1), s.lte(10000))),
    },
    { additionalProperties: s.json() },
  ),
);
