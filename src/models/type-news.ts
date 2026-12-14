import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeNews = {
  News: "news",
} as const;
export type TypeNews = (typeof TypeNews)[keyof typeof TypeNews] | (string & {});

export const typeNewsSchema: EnumSchema<TypeNews> = s.enumOf<TypeNews>(TypeNews);
