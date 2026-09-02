import { s, type EnumSchema } from "../core/index.js";

export const Type44 = {
  Research: "research",
} as const;
export type Type44 = (typeof Type44)[keyof typeof Type44] | (string & {});

export const type44Schema: EnumSchema<Type44> = s.enumOf<Type44>(Type44);
