import { s, type Schema } from "../core/index.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";

export type Options = {
  scrapeOptions?: ScrapeOptions;
};

export const optionsSchema: Schema<Options> = s.object<Options>({
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
});
