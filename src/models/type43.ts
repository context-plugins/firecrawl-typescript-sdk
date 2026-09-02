import { s, type EnumSchema } from "../core/index.js";

export const Type43 = {
  Github: "github",
} as const;
export type Type43 = (typeof Type43)[keyof typeof Type43] | (string & {});

export const type43Schema: EnumSchema<Type43> = s.enumOf<Type43>(Type43);
