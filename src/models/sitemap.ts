import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap
 * and only crawl the entered URL and discover pages from there onwards. If you set it to 'only',
 * the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover
 * links from HTML.
 */
export const Sitemap = {
  Skip: "skip",
  Include: "include",
  Only: "only",
} as const;
export type Sitemap = (typeof Sitemap)[keyof typeof Sitemap] | (string & {});

export const sitemapSchema: EnumSchema<Sitemap> = s.enumOf<Sitemap>(Sitemap);
