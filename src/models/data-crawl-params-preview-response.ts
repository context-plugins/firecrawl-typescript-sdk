import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sitemapDataSchema, type SitemapData } from "./sitemap-data.js";

export type DataCrawlParamsPreviewResponse = {
  /** The URL to crawl */
  url?: string;
  /** URL patterns to include */
  includePaths?: string[];
  /** URL patterns to exclude */
  excludePaths?: string[];
  /** Maximum crawl depth */
  maxDepth?: number;
  /** Maximum discovery depth */
  maxDiscoveryDepth?: number;
  /** Whether to crawl the entire domain */
  crawlEntireDomain?: boolean;
  /** Whether to allow external links */
  allowExternalLinks?: boolean;
  /** Whether to allow subdomains */
  allowSubdomains?: boolean;
  /** Sitemap handling strategy */
  sitemap?: SitemapData;
  /** Whether to ignore query parameters */
  ignoreQueryParameters?: boolean;
  /** Whether robots.txt rules are ignored */
  ignoreRobotsTxt?: boolean;
  /** Custom User-Agent string used for robots.txt evaluation */
  robotsUserAgent?: string;
  /** Whether to deduplicate similar URLs */
  deduplicateSimilarUrLs?: boolean;
  /** Delay between requests in milliseconds */
  delay?: number;
  /** Maximum number of pages to crawl */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dataCrawlParamsPreviewResponseProperties: s.Shape<DataCrawlParamsPreviewResponse> = {
  url: s.optional(s.string()),
  includePaths: s.optional(s.array(s.string())),
  excludePaths: s.optional(s.array(s.string())),
  maxDepth: s.optional(s.int()),
  maxDiscoveryDepth: s.optional(s.int()),
  crawlEntireDomain: s.optional(s.boolean()),
  allowExternalLinks: s.optional(s.boolean()),
  allowSubdomains: s.optional(s.boolean()),
  sitemap: s.optional(s.lazy(() => sitemapDataSchema)),
  ignoreQueryParameters: s.optional(s.boolean()),
  ignoreRobotsTxt: s.optional(s.boolean()),
  robotsUserAgent: s.optional(s.string()),
  deduplicateSimilarUrLs: s.optional(s.boolean()),
  delay: s.optional(s.float64()),
  limit: s.optional(s.int()),
  _keysMap: {
    deduplicateSimilarUrLs: "deduplicateSimilarURLs",
  },
};

export const dataCrawlParamsPreviewResponseInternalSchema: Schema<DataCrawlParamsPreviewResponse> =
  s.object<DataCrawlParamsPreviewResponse>(dataCrawlParamsPreviewResponseProperties, {
    additionalProperties: s.json(),
  });

export const dataCrawlParamsPreviewResponseSchema: Schema<DataCrawlParamsPreviewResponse> = s.lazySchema(() =>
  s.object<DataCrawlParamsPreviewResponse>(
    {
      ...dataCrawlParamsPreviewResponseProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
