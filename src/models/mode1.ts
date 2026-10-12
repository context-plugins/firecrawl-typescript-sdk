import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto" (default):
 * attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR parsing on every
 * page.
 */
export const Mode1 = {
  Fast: "fast",
  Auto: "auto",
  Ocr: "ocr",
} as const;
export type Mode1 = (typeof Mode1)[keyof typeof Mode1] | (string & {});

export const mode1Schema: EnumSchema<Mode1> = s.enumOf<Mode1>(Mode1);
