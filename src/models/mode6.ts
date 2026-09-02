import { s, type EnumSchema } from "../core/index.js";

export const Mode6 = {
  Off: "off",
  Normal: "normal",
} as const;
export type Mode6 = (typeof Mode6)[keyof typeof Mode6] | (string & {});

export const mode6Schema: EnumSchema<Mode6> = s.enumOf<Mode6>(Mode6);
