import { s, type Schema } from "../../core/index.js";
import { crawlTargetSchema, type CrawlTarget } from "../crawl-target.js";
import { scrapeTargetSchema, type ScrapeTarget } from "../scrape-target.js";
import { searchTargetSchema, type SearchTarget } from "../search-target.js";

export type MonitorTarget = ScrapeTarget | CrawlTarget | SearchTarget;

export const monitorTargetSchema: Schema<MonitorTarget> = s.of<MonitorTarget>(
  s.union([
    s.lazy(() => scrapeTargetSchema),
    s.lazy(() => crawlTargetSchema),
    s.lazy(() => searchTargetSchema),
  ]),
);
