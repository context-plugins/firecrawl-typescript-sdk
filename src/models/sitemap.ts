import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Sitemap = {
  Skip: "skip",
  Include: "include",
  Only: "only",
} as const;
export type Sitemap = (typeof Sitemap)[keyof typeof Sitemap] | (string & {});

export const sitemapSchema: EnumSchema<Sitemap> = s.enumOf<Sitemap>(Sitemap);
