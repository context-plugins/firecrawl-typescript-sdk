import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Proxy = {
  Basic: "basic",
  Enhanced: "enhanced",
  Auto: "auto",
} as const;
export type Proxy = (typeof Proxy)[keyof typeof Proxy] | (string & {});

export const proxySchema: EnumSchema<Proxy> = s.enumOf<Proxy>(Proxy);
