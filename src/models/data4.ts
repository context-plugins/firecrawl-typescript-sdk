import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { sitemap1Schema, type Sitemap1 } from "./sitemap1.js";

export type Data4 = {
  url?: string;
  includePaths?: string[];
  excludePaths?: string[];
  maxDepth?: number;
  maxDiscoveryDepth?: number;
  crawlEntireDomain?: boolean;
  allowExternalLinks?: boolean;
  allowSubdomains?: boolean;
  sitemap?: Sitemap1;
  ignoreQueryParameters?: boolean;
  ignoreRobotsTxt?: boolean;
  robotsUserAgent?: string;
  deduplicateSimilarUrLs?: boolean;
  delay?: number;
  limit?: number;
};

export const data4Schema: Schema<Data4> = s.object<Data4>({
  url: s.optional(s.string()),
  includePaths: s.optional(s.array(s.string())),
  excludePaths: s.optional(s.array(s.string())),
  maxDepth: s.optional(s.number()),
  maxDiscoveryDepth: s.optional(s.number()),
  crawlEntireDomain: s.optional(s.boolean()),
  allowExternalLinks: s.optional(s.boolean()),
  allowSubdomains: s.optional(s.boolean()),
  sitemap: s.optional(s.lazy(() => sitemap1Schema)),
  ignoreQueryParameters: s.optional(s.boolean()),
  ignoreRobotsTxt: s.optional(s.boolean()),
  robotsUserAgent: s.optional(s.string()),
  deduplicateSimilarUrLs: s.optional(s.boolean()),
  delay: s.optional(s.number()),
  limit: s.optional(s.number()),
  _keysMap: {
    deduplicateSimilarUrLs: "deduplicateSimilarURLs",
  },
});
