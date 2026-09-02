import { s, type Schema } from "../../core/index.js";

export type Title = string | string[];

export const titleSchema: Schema<Title> = s.of<Title>(s.union([s.string(), s.array(s.string())]));
