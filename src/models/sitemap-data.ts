import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sitemap handling strategy */
export const SitemapData = {
  Skip: "skip",
  Include: "include",
} as const;
export type SitemapData = (typeof SitemapData)[keyof typeof SitemapData] | (string & {});

export const sitemapDataSchema: EnumSchema<SitemapData> = s.enumOf<SitemapData>(SitemapData);
