import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Description extracted from the page, can be a string or array of strings */
export type Description = string | string[];

export const descriptionSchema: Schema<Description> = s.of<Description>(
  s.union([s.string(), s.array(s.string())]),
);
