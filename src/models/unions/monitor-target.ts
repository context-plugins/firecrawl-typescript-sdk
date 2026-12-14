import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { crawlTargetInternalSchema, crawlTargetSchema, type CrawlTarget } from "../crawl-target.js";
import { scrapeTargetInternalSchema, scrapeTargetSchema, type ScrapeTarget } from "../scrape-target.js";
import { searchTargetInternalSchema, searchTargetSchema, type SearchTarget } from "../search-target.js";

export type MonitorTarget = ScrapeTarget | CrawlTarget | SearchTarget;

export const monitorTargetInternalSchema: Schema<MonitorTarget> = s.of<MonitorTarget>(
  s.union([
    s.lazy(() => scrapeTargetInternalSchema),
    s.lazy(() => crawlTargetInternalSchema),
    s.lazy(() => searchTargetInternalSchema),
  ]),
);

export const monitorTargetSchema: Schema<MonitorTarget> = s.lazySchema(() =>
  s.of<MonitorTarget>(
    s.union([
      s.lazy(() => scrapeTargetSchema),
      s.lazy(() => crawlTargetSchema),
      s.lazy(() => searchTargetSchema),
    ]),
  ),
);
