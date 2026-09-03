import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";

export type ScrapeTarget = {
  id?: string;
  type: "scrape";
  urls: string[];
  scrapeOptions?: ScrapeOptions;
};

export const scrapeTargetSchema: Schema<ScrapeTarget> = s.object<ScrapeTarget>({
  id: s.optional(s.string()),
  type: s.literal("scrape"),
  urls: s.array(s.string()),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
});
