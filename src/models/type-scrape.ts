import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Scrape the current page content, returns the url and the html. */
export const TypeScrape = {
  Scrape: "scrape",
} as const;
export type TypeScrape = (typeof TypeScrape)[keyof typeof TypeScrape] | (string & {});

export const typeScrapeSchema: EnumSchema<TypeScrape> = s.enumOf<TypeScrape>(TypeScrape);
