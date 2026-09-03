import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Language1 = string | string[];

export const language1Schema: Schema<Language1> = s.of<Language1>(s.union([s.string(), s.array(s.string())]));
