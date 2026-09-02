import { s, type Schema } from "../core/index.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import { typeSchema, type Type } from "./type.js";

export type ScrapeTarget = {
  id?: string;
  type: Type;
  urls: string[];
  scrapeOptions?: ScrapeOptions;
};

export const scrapeTargetSchema: Schema<ScrapeTarget> = s.object<ScrapeTarget>({
  id: s.optional(s.string()),
  type: typeSchema,
  urls: s.array(s.string()),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
});
