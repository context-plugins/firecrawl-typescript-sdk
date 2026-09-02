import { s, type EnumSchema } from "../core/index.js";

export const Mode2 = {
  Accurate: "accurate",
  Aggressive: "aggressive",
  Fast: "fast",
} as const;
export type Mode2 = (typeof Mode2)[keyof typeof Mode2] | (string & {});

export const mode2Schema: EnumSchema<Mode2> = s.enumOf<Mode2>(Mode2);
