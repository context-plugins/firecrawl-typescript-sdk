import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sitemap handling strategy */
export const Sitemap1 = {
  Skip: "skip",
  Include: "include",
} as const;
export type Sitemap1 = (typeof Sitemap1)[keyof typeof Sitemap1] | (string & {});

export const sitemap1Schema: EnumSchema<Sitemap1> = s.enumOf<Sitemap1>(Sitemap1);
