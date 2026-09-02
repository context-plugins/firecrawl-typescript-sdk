import { s, type EnumSchema } from "../core/index.js";

export const Type14 = {
  Video: "video",
} as const;
export type Type14 = (typeof Type14)[keyof typeof Type14] | (string & {});

export const type14Schema: EnumSchema<Type14> = s.enumOf<Type14>(Type14);
