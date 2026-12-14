import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`. */
export const ProxyParseOptions = {
  Basic: "basic",
  Auto: "auto",
} as const;
export type ProxyParseOptions = (typeof ProxyParseOptions)[keyof typeof ProxyParseOptions] | (string & {});

export const proxyParseOptionsSchema: EnumSchema<ProxyParseOptions> =
  s.enumOf<ProxyParseOptions>(ProxyParseOptions);
