import { s, type EnumSchema } from "../core/index.js";

export const ColorScheme = {
  Light: "light",
  Dark: "dark",
} as const;
export type ColorScheme = (typeof ColorScheme)[keyof typeof ColorScheme] | (string & {});

export const colorSchemeSchema: EnumSchema<ColorScheme> = s.enumOf<ColorScheme>(ColorScheme);
