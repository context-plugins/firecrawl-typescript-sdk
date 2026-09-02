import { s, type EnumSchema } from "../core/index.js";

export const Type10 = {
  Branding: "branding",
} as const;
export type Type10 = (typeof Type10)[keyof typeof Type10] | (string & {});

export const type10Schema: EnumSchema<Type10> = s.enumOf<Type10>(Type10);
