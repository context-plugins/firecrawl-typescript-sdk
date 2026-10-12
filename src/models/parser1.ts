import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { Mode4, mode4Schema } from "./mode4.js";
import { type17Schema, type Type17 } from "./type17.js";

export type Parser1 = {
  type: Type17;
  /**
   * PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr":
   * OCR on every page.
   *
   * @default Mode4.Auto
   */
  mode?: Mode4;
  /** Maximum number of pages to parse from the PDF. */
  maxPages?: number;
};

export const parser1Schema: Schema<Parser1> = s.object<Parser1>({
  type: type17Schema,
  mode: s.defaulted(mode4Schema, Mode4.Auto),
  maxPages: s.optional(s.int()),
});
