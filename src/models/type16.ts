import { s, type EnumSchema } from "../core/index.js";

export const Type16 = {
  Highlights: "highlights",
} as const;
export type Type16 = (typeof Type16)[keyof typeof Type16] | (string & {});

export const type16Schema: EnumSchema<Type16> = s.enumOf<Type16>(Type16);
