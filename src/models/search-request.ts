import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enterpriseSchema, type Enterprise } from "./enterprise.js";
import { scrapeOptionsInternalSchema, scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import {
  threatProtectionOverrideInternalSchema,
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";
import { categorySchema, type Category } from "./unions/category.js";
import { sourceSearchRequestSchema, type SourceSearchRequest } from "./unions/source-search-request.js";

export type SearchRequest = {
  /** The search query */
  query: string;
  /**
   * Maximum number of results to return (per source type when using multiple sources)
   *
   * @default 10
   */
  limit?: number;
  /**
   * Sources to search. Will determine the arrays available in the response. Defaults to ['web'].
   */
  sources?: SourceSearchRequest[];
  /**
   * Categories to filter results by. Defaults to [], which means results will not be filtered by
   * any categories.
   */
  categories?: Category[];
  /**
   * Restricts search results to the specified domains. Domains should be hostnames only, without
   * protocol or path. Cannot be used with excludeDomains.
   */
  includeDomains?: string[];
  /**
   * Excludes search results from the specified domains. Domains should be hostnames only, without
   * protocol or path. Cannot be used with includeDomains.
   */
  excludeDomains?: string[];
  /**
   * Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`,
   * `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort
   * by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.
   */
  tbs?: string;
  /**
   * Location parameter for search results (e.g. `San Francisco,California,United States`). For best
   * results, set both this and the `country` parameter.
   */
  location?: string;
  /**
   * ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this
   * and the `location` parameter.
   *
   * @default "US"
   */
  country?: string;
  /**
   * When `true`, filters explicit content from search results (SafeSearch). Omit to keep the
   * default behavior, which does not apply the filter.
   */
  safe?: boolean;
  /** Timeout in milliseconds @default 60000 */
  timeout?: number;
  /**
   * Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This
   * helps reduce errors if you are piping data from search into other Firecrawl API endpoints.
   *
   * @default false
   */
  ignoreInvalidUrLs?: boolean;
  /**
   * Generate query-relevant highlights for search results. Set to false to return provider
   * descriptions or snippets without highlighting.
   *
   * @default true
   */
  highlights?: boolean;
  /**
   * Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10
   * credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be
   * enabled for your team.
   */
  enterprise?: Enterprise[];
  /** Options for scraping search results */
  scrapeOptions?: ScrapeOptions;
  /**
   * Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection)
   * override. Fields you provide replace the corresponding fields of your organization's policy for
   * this request only; omitted fields keep their organization-level values. Requires Threat
   * Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected
   * with a 403. If your organization has disabled request overrides, any request that includes this
   * object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not
   * be set to `off`.
   */
  threatProtection?: ThreatProtectionOverride;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchRequestProperties: s.Shape<SearchRequest> = {
  query: s.string(),
  limit: s.defaulted(s.int(), 10),
  sources: s.optional(s.array(s.lazy(() => sourceSearchRequestSchema))),
  categories: s.optional(s.array(s.lazy(() => categorySchema))),
  includeDomains: s.optional(s.array(s.string())),
  excludeDomains: s.optional(s.array(s.string())),
  tbs: s.optional(s.string()),
  location: s.optional(s.string()),
  country: s.defaulted(s.string(), "US"),
  safe: s.optional(s.boolean()),
  timeout: s.defaulted(s.int(), 60000),
  ignoreInvalidUrLs: s.defaulted(s.boolean(), false),
  highlights: s.defaulted(s.boolean(), true),
  enterprise: s.optional(s.array(s.lazy(() => enterpriseSchema))),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsInternalSchema)),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideInternalSchema)),
  _keysMap: {
    ignoreInvalidUrLs: "ignoreInvalidURLs",
  },
};

export const searchRequestInternalSchema: Schema<SearchRequest> = s.object<SearchRequest>(
  searchRequestProperties,
  { additionalProperties: s.json() },
);

export const searchRequestSchema: Schema<SearchRequest> = s.lazySchema(() =>
  s.object<SearchRequest>(
    {
      ...searchRequestProperties,
      query: s.string().check(s.maxLength(500)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 10),
      includeDomains: s.optional(s.array(s.string().check(s.hostname()))),
      excludeDomains: s.optional(s.array(s.string().check(s.hostname()))),
      scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
      threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
