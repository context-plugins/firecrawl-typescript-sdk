import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";

/** The crawler options used for this crawl */
export type Options = {
  scrapeOptions?: ScrapeOptions;
};

export const optionsSchema: Schema<Options> = s.object<Options>({
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
});
