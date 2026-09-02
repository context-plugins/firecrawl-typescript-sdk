import { s, type Schema } from "../../core/index.js";

export type Keywords = string | string[];

export const keywordsSchema: Schema<Keywords> = s.of<Keywords>(s.union([s.string(), s.array(s.string())]));
