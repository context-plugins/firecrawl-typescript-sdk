import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Skills1 = {
  Only: "only",
} as const;
export type Skills1 = (typeof Skills1)[keyof typeof Skills1] | (string & {});

export const skills1Schema: EnumSchema<Skills1> = s.enumOf<Skills1>(Skills1);
