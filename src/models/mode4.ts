import { s, type EnumSchema } from "../core/index.js";

export const Mode4 = {
  Fast: "fast",
  Auto: "auto",
  Ocr: "ocr",
} as const;
export type Mode4 = (typeof Mode4)[keyof typeof Mode4] | (string & {});

export const mode4Schema: EnumSchema<Mode4> = s.enumOf<Mode4>(Mode4);
