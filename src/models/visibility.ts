import { s, type EnumSchema } from "../core/index.js";

export const Visibility = {
  Visible: "visible",
  Hidden: "hidden",
} as const;
export type Visibility = (typeof Visibility)[keyof typeof Visibility] | (string & {});

export const visibilitySchema: EnumSchema<Visibility> = s.enumOf<Visibility>(Visibility);
