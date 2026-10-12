import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Title extracted from the page, can be a string or array of strings */
export type Title = string | string[];

export const titleSchema: Schema<Title> = s.of<Title>(s.union([s.string(), s.array(s.string())]));
