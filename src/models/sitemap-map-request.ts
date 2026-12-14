import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If
 * you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`),
 * the sitemap and other methods will be used together to find URLs.
 */
export const SitemapMapRequest = {
  Skip: "skip",
  Include: "include",
  Only: "only",
} as const;
export type SitemapMapRequest = (typeof SitemapMapRequest)[keyof typeof SitemapMapRequest] | (string & {});

export const sitemapMapRequestSchema: EnumSchema<SitemapMapRequest> =
  s.enumOf<SitemapMapRequest>(SitemapMapRequest);
