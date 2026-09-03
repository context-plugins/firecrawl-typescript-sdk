import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import { sitemapSchema, type Sitemap } from "./sitemap.js";
import { webhook1Schema, type Webhook1 } from "./webhook1.js";

export type CrawlRequest = {
  url: string;
  prompt?: string;
  excludePaths?: string[];
  includePaths?: string[];
  maxDiscoveryDepth?: number;
  sitemap?: Sitemap;
  ignoreQueryParameters?: boolean;
  regexOnFullUrl?: boolean;
  limit?: number;
  crawlEntireDomain?: boolean;
  allowExternalLinks?: boolean;
  allowSubdomains?: boolean;
  ignoreRobotsTxt?: boolean;
  robotsUserAgent?: string;
  delay?: number;
  maxConcurrency?: number;
  webhook?: Webhook1;
  scrapeOptions?: ScrapeOptions;
  zeroDataRetention?: boolean;
};

export const crawlRequestSchema: Schema<CrawlRequest> = s.object<CrawlRequest>({
  url: s.string(),
  prompt: s.optional(s.string()),
  excludePaths: s.optional(s.array(s.string())),
  includePaths: s.optional(s.array(s.string())),
  maxDiscoveryDepth: s.optional(s.number()),
  sitemap: s.optional(s.lazy(() => sitemapSchema)),
  ignoreQueryParameters: s.optional(s.boolean()),
  regexOnFullUrl: s.optional(s.boolean()),
  limit: s.optional(s.number()),
  crawlEntireDomain: s.optional(s.boolean()),
  allowExternalLinks: s.optional(s.boolean()),
  allowSubdomains: s.optional(s.boolean()),
  ignoreRobotsTxt: s.optional(s.boolean()),
  robotsUserAgent: s.optional(s.string()),
  delay: s.optional(s.number()),
  maxConcurrency: s.optional(s.number()),
  webhook: s.optional(s.lazy(() => webhook1Schema)),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
  zeroDataRetention: s.optional(s.boolean()),
  _keysMap: {
    regexOnFullUrl: "regexOnFullURL",
  },
});
