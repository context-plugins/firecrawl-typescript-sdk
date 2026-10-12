import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`. */
export const Proxy1 = {
  Basic: "basic",
  Auto: "auto",
} as const;
export type Proxy1 = (typeof Proxy1)[keyof typeof Proxy1] | (string & {});

export const proxy1Schema: EnumSchema<Proxy1> = s.enumOf<Proxy1>(Proxy1);
