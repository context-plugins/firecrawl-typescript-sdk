import { s, type EnumSchema } from "../core/index.js";

export const Type42 = {
  News: "news",
} as const;
export type Type42 = (typeof Type42)[keyof typeof Type42] | (string & {});

export const type42Schema: EnumSchema<Type42> = s.enumOf<Type42>(Type42);
