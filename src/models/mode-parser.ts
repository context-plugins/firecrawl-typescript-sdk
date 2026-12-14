import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto" (default):
 * attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR parsing on every
 * page.
 */
export const ModeParser = {
  Fast: "fast",
  Auto: "auto",
  Ocr: "ocr",
} as const;
export type ModeParser = (typeof ModeParser)[keyof typeof ModeParser] | (string & {});

export const modeParserSchema: EnumSchema<ModeParser> = s.enumOf<ModeParser>(ModeParser);
