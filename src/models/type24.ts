import { s, type EnumSchema } from "../core/index.js";

export const Type24 = {
  Scroll: "scroll",
} as const;
export type Type24 = (typeof Type24)[keyof typeof Type24] | (string & {});

export const type24Schema: EnumSchema<Type24> = s.enumOf<Type24>(Type24);
