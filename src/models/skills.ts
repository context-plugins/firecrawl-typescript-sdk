import { s, type EnumSchema } from "../core/index.js";

export const Skills = {
  Only: "only",
} as const;
export type Skills = (typeof Skills)[keyof typeof Skills] | (string & {});

export const skillsSchema: EnumSchema<Skills> = s.enumOf<Skills>(Skills);
