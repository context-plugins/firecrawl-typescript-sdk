import { s, type EnumSchema } from "../core/index.js";

export const Proxy1 = {
  Basic: "basic",
  Auto: "auto",
} as const;
export type Proxy1 = (typeof Proxy1)[keyof typeof Proxy1] | (string & {});

export const proxy1Schema: EnumSchema<Proxy1> = s.enumOf<Proxy1>(Proxy1);
