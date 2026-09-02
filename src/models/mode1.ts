import { s, type EnumSchema } from "../core/index.js";

export const Mode1 = {
  Fast: "fast",
  Auto: "auto",
  Ocr: "ocr",
} as const;
export type Mode1 = (typeof Mode1)[keyof typeof Mode1] | (string & {});

export const mode1Schema: EnumSchema<Mode1> = s.enumOf<Mode1>(Mode1);
