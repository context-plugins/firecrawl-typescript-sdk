import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of proxy to use.
 *
 *  - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and usually
 *    works.
 *  - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower,
 *    but more reliable on certain sites. Billed at the same credit cost as basic.
 *  - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic proxy
 *    fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost is
 *    billed.
 */
export const Proxy = {
  Basic: "basic",
  Enhanced: "enhanced",
  Auto: "auto",
} as const;
export type Proxy = (typeof Proxy)[keyof typeof Proxy] | (string & {});

export const proxySchema: EnumSchema<Proxy> = s.enumOf<Proxy>(Proxy);
