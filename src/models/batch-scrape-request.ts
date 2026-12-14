import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditMetadataInternalSchema, auditMetadataSchema, type AuditMetadata } from "./audit-metadata.js";
import { locationInternalSchema, locationSchema, type Location } from "./location.js";
import { parserInternalSchema, parserSchema, type Parser } from "./parser.js";
import { profileInternalSchema, profileSchema, type Profile } from "./profile.js";
import { Proxy, proxySchema } from "./proxy.js";
import {
  threatProtectionOverrideInternalSchema,
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";
import { actionInternalSchema, actionSchema, type Action } from "./unions/action.js";
import {
  formatScrapeOptionsInternalSchema,
  formatScrapeOptionsSchema,
  type FormatScrapeOptions,
} from "./unions/format-scrape-options.js";
import { redactPiiSchema, type RedactPii } from "./unions/redact-pii.js";
import { webhookSchema, type Webhook } from "./webhook.js";

export type BatchScrapeRequest = {
  urls: string[];
  /** A webhook specification object. */
  webhook?: Webhook;
  /**
   * Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for
   * this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.
   */
  maxConcurrency?: number;
  /**
   * If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing
   * the entire request, a batch scrape using the remaining valid URLs will be created, and the
   * invalid URLs will be returned in the invalidURLs field of the response.
   *
   * @default true
   */
  ignoreInvalidUrLs?: boolean;
  /**
   * Output formats to include in the response. You can specify one or more formats, either as
   * strings (e.g., `'markdown'`) or as objects with additional options (e.g., `{ type: 'json',
   * schema: {...} }`). Some formats require specific options to be set. Example: `['markdown', {
   * type: 'json', schema: {...} }]`.
   */
  formats?: FormatScrapeOptions[];
  /**
   * Only return the main content of the page excluding headers, navs, footers, etc. This is a
   * deterministic HTML-level filter applied before markdown is generated; no LLM is involved.
   *
   * @default true
   */
  onlyMainContent?: boolean;
  /**
   * Beta. Run an additional LLM-based pass over the generated markdown to remove residual
   * boilerplate that `onlyMainContent` can miss (cookie banners, ad blocks, social share widgets,
   * breadcrumbs, newsletter signups, comment sections, related-article lists). Headings, lists,
   * tables, code blocks, image references, and inline links are preserved. Can be combined with
   * `onlyMainContent` (the most common setup) or used on its own. Skipped with a warning when the
   * markdown exceeds the cleaning model's output token limit (the original markdown is preserved).
   * Not supported on zero-data-retention requests.
   *
   * @default false
   */
  onlyCleanContent?: boolean;
  /** Tags to include in the output. */
  includeTags?: string[];
  /** Tags to exclude from the output. */
  excludeTags?: string[];
  /**
   * Returns a cached version of the page if it is younger than this age in milliseconds. If a
   * cached version of the page is older than this value, the page will be scraped. If you do not
   * need extremely fresh data, enabling this can speed up your scrapes by 500%. Defaults to 2 days.
   *
   * @default 172800000
   */
  maxAge?: number;
  /**
   * When set, the request only checks the cache and never triggers a fresh scrape. The value is in
   * milliseconds and specifies the minimum age the cached data must be. If matching cached data
   * exists, it is returned instantly. If no cached data is found, a 404 with error code
   * SCRAPE_NO_CACHED_DATA is returned. Set to 1 to accept any cached data regardless of age.
   */
  minAge?: number;
  /** Headers to send with the request. Can be used to send cookies, user-agent, etc. */
  headers?: Record<string, unknown>;
  /**
   * Specify a delay in milliseconds before fetching the content, allowing the page sufficient time
   * to load. This waiting time is in addition to Firecrawl's smart wait feature.
   *
   * @default 0
   */
  waitFor?: number;
  /**
   * Set to true if you want to emulate scraping from a mobile device. Useful for testing responsive
   * pages and taking mobile screenshots.
   *
   * @default false
   */
  mobile?: boolean;
  /** Skip TLS certificate verification when making requests. @default true */
  skipTlsVerification?: boolean;
  /**
   * Timeout in milliseconds for the request. Minimum is 1000 (1 second). Default is 60000 (60
   * seconds). Maximum is 300000 (300 seconds).
   *
   * @default 60000
   */
  timeout?: number;
  /**
   * Controls how files are processed during scraping. When "pdf" is included (default), the PDF
   * content is extracted and converted to markdown format, with billing based on the number of
   * pages (1 credit per page). When an empty array is passed, the PDF file is returned in base64
   * encoding with a flat rate of 1 credit for the entire PDF.
   */
  parsers?: Parser[];
  /** Actions to perform on the page before grabbing the content */
  actions?: Action[];
  /**
   * Location settings for the request. When specified, this will use an appropriate proxy if
   * available and emulate the corresponding language and timezone settings. Defaults to 'US' if not
   * specified.
   */
  location?: Location;
  /**
   * Removes all base 64 images from the markdown output, which may be overwhelmingly long. This
   * does not affect html or rawHtml formats. The image's alt text remains in the output, but the
   * URL is replaced with a placeholder.
   *
   * @default true
   */
  removeBase64Images?: boolean;
  /** Enables ad-blocking and cookie popup blocking. @default true */
  blockAds?: boolean;
  /**
   * Specifies the type of proxy to use.
   *
   *  - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and
   *    usually works.
   *  - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower,
   *    but more reliable on certain sites. Billed at the same credit cost as basic.
   *  - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic
   *    proxy fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost
   *    is billed.
   *
   * @default Proxy.Auto
   */
  proxy?: Proxy;
  /**
   * If true, the page will be stored in the Firecrawl index and cache. Setting this to false is
   * useful if your scraping activity may have data protection concerns. Using some parameters
   * associated with sensitive scraping (e.g. actions, headers) will force this parameter to be
   * false.
   *
   * @default true
   */
  storeInCache?: boolean;
  /**
   * If true, serves the request from Firecrawl's cache only and never makes an outbound request to
   * the target URL. Designed for compliance-constrained or air-gapped environments where the scrape
   * request itself could leak sensitive information. On cache miss, returns a 404 with error code
   * SCRAPE_LOCKDOWN_CACHE_MISS (the URL is never logged on miss). Lockdown requests are treated as
   * zero data retention. Default maxAge is extended to 2 years so existing cached pages remain
   * eligible. Billed at 5 credits on hit, 1 credit on cache miss.
   *
   * @default false
   */
  lockdown?: boolean;
  /**
   * Redact personally identifiable information from returned markdown. Pass `true` to use defaults,
   * or an object to tune mode, entities, and replacement style.
   */
  redactPii?: RedactPii;
  /**
   * Enable persistent browser storage across scrape and interact sessions. Pass a profile when
   * scraping to preserve cookies, localStorage, and session data. Sessions with the same profile
   * name share browser state.
   */
  profile?: Profile;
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
  /**
   * User attribution included with SIEM logging events when SIEM Logging is enabled for the
   * organization.
   */
  auditMetadata?: AuditMetadata;
  /**
   * If true, this will enable zero data retention for this batch scrape. To enable this feature,
   * please contact help@firecrawl.dev
   *
   * @default false
   */
  zeroDataRetention?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const batchScrapeRequestProperties: s.Shape<BatchScrapeRequest> = {
  urls: s.array(s.string()),
  webhook: s.optional(s.lazy(() => webhookSchema)),
  maxConcurrency: s.optional(s.int()),
  ignoreInvalidUrLs: s.defaulted(s.boolean(), true),
  formats: s.optional(s.array(s.lazy(() => formatScrapeOptionsInternalSchema))),
  onlyMainContent: s.defaulted(s.boolean(), true),
  onlyCleanContent: s.defaulted(s.boolean(), false),
  includeTags: s.optional(s.array(s.string())),
  excludeTags: s.optional(s.array(s.string())),
  maxAge: s.defaulted(s.int(), 172800000),
  minAge: s.optional(s.int()),
  headers: s.optional(s.record(s.string(), s.unknown())),
  waitFor: s.defaulted(s.int(), 0),
  mobile: s.defaulted(s.boolean(), false),
  skipTlsVerification: s.defaulted(s.boolean(), true),
  timeout: s.defaulted(s.int(), 60000),
  parsers: s.optional(s.array(s.lazy(() => parserInternalSchema))),
  actions: s.optional(s.array(s.lazy(() => actionInternalSchema))),
  location: s.optional(s.lazy(() => locationInternalSchema)),
  removeBase64Images: s.defaulted(s.boolean(), true),
  blockAds: s.defaulted(s.boolean(), true),
  proxy: s.defaulted(proxySchema, Proxy.Auto),
  storeInCache: s.defaulted(s.boolean(), true),
  lockdown: s.defaulted(s.boolean(), false),
  redactPii: s.optional(s.lazy(() => redactPiiSchema)),
  profile: s.optional(s.lazy(() => profileInternalSchema)),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideInternalSchema)),
  auditMetadata: s.optional(s.lazy(() => auditMetadataInternalSchema)),
  zeroDataRetention: s.defaulted(s.boolean(), false),
  _keysMap: {
    ignoreInvalidUrLs: "ignoreInvalidURLs",
    redactPii: "redactPII",
  },
};

export const batchScrapeRequestInternalSchema: Schema<BatchScrapeRequest> = s.object<BatchScrapeRequest>(
  batchScrapeRequestProperties,
  { additionalProperties: s.json() },
);

export const batchScrapeRequestSchema: Schema<BatchScrapeRequest> = s.lazySchema(() =>
  s.object<BatchScrapeRequest>(
    {
      ...batchScrapeRequestProperties,
      urls: s.array(s.string().check(s.url())),
      formats: s.optional(s.array(s.lazy(() => formatScrapeOptionsSchema))),
      timeout: s.defaulted(s.int().check(s.gte(1000), s.lte(300000)), 60000),
      parsers: s.optional(s.array(s.lazy(() => parserSchema))),
      actions: s.optional(s.array(s.lazy(() => actionSchema))),
      location: s.optional(s.lazy(() => locationSchema)),
      profile: s.optional(s.lazy(() => profileSchema)),
      threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
      auditMetadata: s.optional(s.lazy(() => auditMetadataSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
