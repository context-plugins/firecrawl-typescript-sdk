import { s, type EnumSchema } from "../core/index.js";

export const Sitemap = {
  Skip: "skip",
  Include: "include",
  Only: "only",
} as const;
export type Sitemap = (typeof Sitemap)[keyof typeof Sitemap] | (string & {});

export const sitemapSchema: EnumSchema<Sitemap> = s.enumOf<Sitemap>(Sitemap);
