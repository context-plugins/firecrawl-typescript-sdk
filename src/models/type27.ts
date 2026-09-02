import { s, type EnumSchema } from "../core/index.js";

export const Type27 = {
  Pdf: "pdf",
} as const;
export type Type27 = (typeof Type27)[keyof typeof Type27] | (string & {});

export const type27Schema: EnumSchema<Type27> = s.enumOf<Type27>(Type27);
