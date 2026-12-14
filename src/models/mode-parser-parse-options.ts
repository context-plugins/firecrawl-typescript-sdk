import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR
 * on every page.
 */
export const ModeParserParseOptions = {
  Fast: "fast",
  Auto: "auto",
  Ocr: "ocr",
} as const;
export type ModeParserParseOptions =
  | (typeof ModeParserParseOptions)[keyof typeof ModeParserParseOptions]
  | (string & {});

export const modeParserParseOptionsSchema: EnumSchema<ModeParserParseOptions> =
  s.enumOf<ModeParserParseOptions>(ModeParserParseOptions);
