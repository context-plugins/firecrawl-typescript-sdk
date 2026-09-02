import { s, type EnumSchema } from "../core/index.js";

export const Mode5 = {
  Similar: "similar",
  Citers: "citers",
  References: "references",
} as const;
export type Mode5 = (typeof Mode5)[keyof typeof Mode5] | (string & {});

export const mode5Schema: EnumSchema<Mode5> = s.enumOf<Mode5>(Mode5);
