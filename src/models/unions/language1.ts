import { s, type Schema } from "../../core/index.js";

export type Language1 = string | string[];

export const language1Schema: Schema<Language1> = s.of<Language1>(s.union([s.string(), s.array(s.string())]));
