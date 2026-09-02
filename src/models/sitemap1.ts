import { s, type EnumSchema } from "../core/index.js";

export const Sitemap1 = {
  Skip: "skip",
  Include: "include",
} as const;
export type Sitemap1 = (typeof Sitemap1)[keyof typeof Sitemap1] | (string & {});

export const sitemap1Schema: EnumSchema<Sitemap1> = s.enumOf<Sitemap1>(Sitemap1);
