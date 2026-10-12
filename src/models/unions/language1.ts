import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Language extracted from the page, can be a string or array of strings */
export type Language1 = string | string[];

export const language1Schema: Schema<Language1> = s.of<Language1>(s.union([s.string(), s.array(s.string())]));
