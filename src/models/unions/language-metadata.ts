import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Language extracted from the page, can be a string or array of strings */
export type LanguageMetadata = string | string[];

export const languageMetadataSchema: Schema<LanguageMetadata> = s.of<LanguageMetadata>(
  s.union([s.string(), s.array(s.string())]),
);
