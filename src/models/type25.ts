import { s, type EnumSchema } from "../core/index.js";

export const Type25 = {
  Scrape: "scrape",
} as const;
export type Type25 = (typeof Type25)[keyof typeof Type25] | (string & {});

export const type25Schema: EnumSchema<Type25> = s.enumOf<Type25>(Type25);
