import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Skills = {
  Only: "only",
} as const;
export type Skills = (typeof Skills)[keyof typeof Skills] | (string & {});

export const skillsSchema: EnumSchema<Skills> = s.enumOf<Skills>(Skills);
