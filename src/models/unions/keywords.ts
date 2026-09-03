import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Keywords = string | string[];

export const keywordsSchema: Schema<Keywords> = s.of<Keywords>(s.union([s.string(), s.array(s.string())]));
