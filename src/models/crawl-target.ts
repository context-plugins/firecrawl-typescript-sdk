import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";

export type CrawlTarget = {
  id?: string;
  type: "crawl";
  url: string;
  crawlOptions?: Record<string, unknown>;
  scrapeOptions?: ScrapeOptions;
};

export const crawlTargetSchema: Schema<CrawlTarget> = s.object<CrawlTarget>({
  id: s.optional(s.string()),
  type: s.literal("crawl"),
  url: s.string(),
  crawlOptions: s.optional(s.record(s.string(), s.unknown())),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
});
