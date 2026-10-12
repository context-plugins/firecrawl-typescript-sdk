import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import { type28Schema, type Type28 } from "./type28.js";

export type CrawlTarget = {
  /** Optional stable ID for this target. Generated if omitted. */
  id?: string;
  type: Type28;
  url: string;
  /** Crawl options such as `limit`, `maxDepth`, `includePaths`, and `excludePaths`. */
  crawlOptions?: Record<string, unknown>;
  scrapeOptions?: ScrapeOptions;
};

export const crawlTargetSchema: Schema<CrawlTarget> = s.object<CrawlTarget>({
  id: s.optional(s.string()),
  type: type28Schema,
  url: s.string(),
  crawlOptions: s.optional(s.record(s.string(), s.unknown())),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
});
