import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { Mode1, mode1Schema } from "./mode1.js";
import { type17Schema, type Type17 } from "./type17.js";

export type Parser = {
  type: Type17;
  /**
   * PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto"
   * (default): attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR
   * parsing on every page.
   *
   * @default Mode1.Auto
   */
  mode?: Mode1;
  /** Maximum number of pages to parse from the PDF. Must be a positive integer up to 10000. */
  maxPages?: number;
};

export const parserSchema: Schema<Parser> = s.object<Parser>({
  type: type17Schema,
  mode: s.defaulted(mode1Schema, Mode1.Auto),
  maxPages: s.optional(s.int()),
});
