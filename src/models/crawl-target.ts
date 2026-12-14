import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scrapeOptionsInternalSchema, scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import { typeCrawlTargetSchema, type TypeCrawlTarget } from "./type-crawl-target.js";

export type CrawlTarget = {
  /** Optional stable ID for this target. Generated if omitted. */
  id?: string;
  type: TypeCrawlTarget;
  url: string;
  /** Crawl options such as `limit`, `maxDepth`, `includePaths`, and `excludePaths`. */
  crawlOptions?: Record<string, unknown>;
  scrapeOptions?: ScrapeOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const crawlTargetProperties: s.Shape<CrawlTarget> = {
  id: s.optional(s.string()),
  type: typeCrawlTargetSchema,
  url: s.string(),
  crawlOptions: s.optional(s.record(s.string(), s.unknown())),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsInternalSchema)),
};

export const crawlTargetInternalSchema: Schema<CrawlTarget> = s.object<CrawlTarget>(crawlTargetProperties, {
  additionalProperties: s.json(),
});

export const crawlTargetSchema: Schema<CrawlTarget> = s.lazySchema(() =>
  s.object<CrawlTarget>(
    {
      ...crawlTargetProperties,
      url: s.string().check(s.url()),
      scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
