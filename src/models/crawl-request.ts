import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scrapeOptionsInternalSchema, scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import { Sitemap, sitemapSchema } from "./sitemap.js";
import { webhookCrawlRequestSchema, type WebhookCrawlRequest } from "./webhook-crawl-request.js";

export type CrawlRequest = {
  /** The base URL to start crawling from */
  url: string;
  /**
   * A prompt to use to generate the crawler options (all the parameters below) from natural
   * language. Explicitly set parameters will override the generated equivalents.
   */
  prompt?: string;
  /**
   * URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set
   * "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern
   * will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap.
   */
  excludePaths?: string[];
  /**
   * URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match
   * the specified patterns will be included in the response. Note: the starting URL is also checked
   * against these patterns — if it does not match, the crawl may return 0 pages. For example, if
   * you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under
   * /blog/ will be included in the results, such as
   * https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap.
   */
  includePaths?: string[];
  /**
   * Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a
   * discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will
   * only crawl the entered URL and all URLs that are linked on that page.
   */
  maxDiscoveryDepth?: number;
  /**
   * Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website
   * sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to
   * 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not
   * discover links from HTML.
   *
   * @default Sitemap.Include
   */
  sitemap?: Sitemap;
  /** Do not re-scrape the same path with different (or none) query parameters @default false */
  ignoreQueryParameters?: boolean;
  /**
   * When true, includePaths and excludePaths regex patterns are matched against the full URL
   * (including query parameters) instead of just the URL pathname. Useful when you need to filter
   * URLs based on query strings.
   *
   * @default false
   */
  regexOnFullUrl?: boolean;
  /** Maximum number of pages to crawl. Default limit is 10000. @default 10000 */
  limit?: number;
  /**
   * Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.
   *
   * false: Only crawls deeper (child) URLs. → e.g. /features/feature-1 → /features/feature-1/tips ✅
   * → Won't follow /pricing or / ❌
   *
   * true: Crawls any internal links, including siblings and parents. → e.g. /features/feature-1 →
   * /pricing, /, etc. ✅
   *
   * Use true for broader internal coverage beyond nested paths.
   *
   * @default false
   */
  crawlEntireDomain?: boolean;
  /**
   * Allows the crawler to follow links to external websites. External links are followed one hop
   * (the links found on those external pages are not crawled). Links pointing to an external site's
   * homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code
   * EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.
   *
   * @default false
   */
  allowExternalLinks?: boolean;
  /** Allows the crawler to follow links to subdomains of the main domain. @default false */
  allowSubdomains?: boolean;
  /**
   * Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to
   * enable.
   *
   * @default false
   */
  ignoreRobotsTxt?: boolean;
  /**
   * Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this
   * User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise
   * only — contact support@firecrawl.com to enable.
   */
  robotsUserAgent?: string;
  /**
   * Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces
   * concurrency to 1.
   */
  delay?: number;
  /**
   * Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for
   * this crawl. If not specified, the crawl adheres to your team's concurrency limit.
   */
  maxConcurrency?: number;
  /** A webhook specification object. */
  webhook?: WebhookCrawlRequest;
  scrapeOptions?: ScrapeOptions;
  /**
   * If true, this will enable zero data retention for this crawl. To enable this feature, please
   * contact help@firecrawl.dev
   *
   * @default false
   */
  zeroDataRetention?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const crawlRequestProperties: s.Shape<CrawlRequest> = {
  url: s.string(),
  prompt: s.optional(s.string()),
  excludePaths: s.optional(s.array(s.string())),
  includePaths: s.optional(s.array(s.string())),
  maxDiscoveryDepth: s.optional(s.int()),
  sitemap: s.defaulted(sitemapSchema, Sitemap.Include),
  ignoreQueryParameters: s.defaulted(s.boolean(), false),
  regexOnFullUrl: s.defaulted(s.boolean(), false),
  limit: s.defaulted(s.int(), 10000),
  crawlEntireDomain: s.defaulted(s.boolean(), false),
  allowExternalLinks: s.defaulted(s.boolean(), false),
  allowSubdomains: s.defaulted(s.boolean(), false),
  ignoreRobotsTxt: s.defaulted(s.boolean(), false),
  robotsUserAgent: s.optional(s.string()),
  delay: s.optional(s.float64()),
  maxConcurrency: s.optional(s.int()),
  webhook: s.optional(s.lazy(() => webhookCrawlRequestSchema)),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsInternalSchema)),
  zeroDataRetention: s.defaulted(s.boolean(), false),
  _keysMap: {
    regexOnFullUrl: "regexOnFullURL",
  },
};

export const crawlRequestInternalSchema: Schema<CrawlRequest> = s.object<CrawlRequest>(
  crawlRequestProperties,
  { additionalProperties: s.json() },
);

export const crawlRequestSchema: Schema<CrawlRequest> = s.lazySchema(() =>
  s.object<CrawlRequest>(
    {
      ...crawlRequestProperties,
      url: s.string().check(s.url()),
      scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
