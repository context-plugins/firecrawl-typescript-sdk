import { s, type EnumSchema } from "../core/index.js";

export const Type30 = {
  Added: "added",
  Removed: "removed",
  Changed: "changed",
} as const;
export type Type30 = (typeof Type30)[keyof typeof Type30] | (string & {});

export const type30Schema: EnumSchema<Type30> = s.enumOf<Type30>(Type30);
