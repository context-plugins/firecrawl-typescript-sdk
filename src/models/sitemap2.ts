import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If
 * you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`),
 * the sitemap and other methods will be used together to find URLs.
 */
export const Sitemap2 = {
  Skip: "skip",
  Include: "include",
  Only: "only",
} as const;
export type Sitemap2 = (typeof Sitemap2)[keyof typeof Sitemap2] | (string & {});

export const sitemap2Schema: EnumSchema<Sitemap2> = s.enumOf<Sitemap2>(Sitemap2);
