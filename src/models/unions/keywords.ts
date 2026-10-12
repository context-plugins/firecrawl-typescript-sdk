import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Keywords extracted from the page, can be a string or array of strings */
export type Keywords = string | string[];

export const keywordsSchema: Schema<Keywords> = s.of<Keywords>(s.union([s.string(), s.array(s.string())]));
