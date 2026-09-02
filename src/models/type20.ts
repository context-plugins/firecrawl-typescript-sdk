import { s, type EnumSchema } from "../core/index.js";

export const Type20 = {
  Screenshot: "screenshot",
} as const;
export type Type20 = (typeof Type20)[keyof typeof Type20] | (string & {});

export const type20Schema: EnumSchema<Type20> = s.enumOf<Type20>(Type20);
