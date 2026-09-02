import { s, type EnumSchema } from "../core/index.js";

export const Sitemap2 = {
  Skip: "skip",
  Include: "include",
  Only: "only",
} as const;
export type Sitemap2 = (typeof Sitemap2)[keyof typeof Sitemap2] | (string & {});

export const sitemap2Schema: EnumSchema<Sitemap2> = s.enumOf<Sitemap2>(Sitemap2);
