import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { sitemap1Schema, type Sitemap1 } from "./sitemap1.js";

export type Data4 = {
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
  sitemap?: Sitemap1;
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
};

export const data4Schema: Schema<Data4> = s.object<Data4>({
  url: s.optional(s.string()),
  includePaths: s.optional(s.array(s.string())),
  excludePaths: s.optional(s.array(s.string())),
  maxDepth: s.optional(s.int()),
  maxDiscoveryDepth: s.optional(s.int()),
  crawlEntireDomain: s.optional(s.boolean()),
  allowExternalLinks: s.optional(s.boolean()),
  allowSubdomains: s.optional(s.boolean()),
  sitemap: s.optional(s.lazy(() => sitemap1Schema)),
  ignoreQueryParameters: s.optional(s.boolean()),
  ignoreRobotsTxt: s.optional(s.boolean()),
  robotsUserAgent: s.optional(s.string()),
  deduplicateSimilarUrLs: s.optional(s.boolean()),
  delay: s.optional(s.float64()),
  limit: s.optional(s.int()),
  _keysMap: {
    deduplicateSimilarUrLs: "deduplicateSimilarURLs",
  },
});
