import { s, type EnumSchema } from "../core/index.js";

export const Type9 = {
  ChangeTracking: "changeTracking",
} as const;
export type Type9 = (typeof Type9)[keyof typeof Type9] | (string & {});

export const type9Schema: EnumSchema<Type9> = s.enumOf<Type9>(Type9);
