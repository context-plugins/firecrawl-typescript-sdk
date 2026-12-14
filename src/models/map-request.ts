import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditMetadataInternalSchema, auditMetadataSchema, type AuditMetadata } from "./audit-metadata.js";
import { locationInternalSchema, locationSchema, type Location } from "./location.js";
import { SitemapMapRequest, sitemapMapRequestSchema } from "./sitemap-map-request.js";
import {
  threatProtectionOverrideInternalSchema,
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";

export type MapRequest = {
  /** The base URL to start crawling from */
  url: string;
  /**
   * Specify a search query to order the results by relevance. Example: 'blog' will return URLs that
   * contain the word 'blog' in the URL ordered by relevance.
   */
  search?: string;
  /**
   * Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If
   * you set it to `only`, only URLs that are in the sitemap will be returned. By default
   * (`include`), the sitemap and other methods will be used together to find URLs.
   *
   * @default SitemapMapRequest.Include
   */
  sitemap?: SitemapMapRequest;
  /** Include subdomains of the website @default true */
  includeSubdomains?: boolean;
  /** Do not return URLs with query parameters @default true */
  ignoreQueryParameters?: boolean;
  /**
   * Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use
   * this parameter when your sitemap has been recently updated.
   *
   * @default false
   */
  ignoreCache?: boolean;
  /** Maximum number of links to return @default 5000 */
  limit?: number;
  /** Timeout in milliseconds. There is no timeout by default. */
  timeout?: number;
  /**
   * Location settings for the request. When specified, this will use an appropriate proxy if
   * available and emulate the corresponding language and timezone settings. Defaults to 'US' if not
   * specified.
   */
  location?: Location;
  /**
   * User attribution included with SIEM logging events when SIEM Logging is enabled for the
   * organization.
   */
  auditMetadata?: AuditMetadata;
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

const mapRequestProperties: s.Shape<MapRequest> = {
  url: s.string(),
  search: s.optional(s.string()),
  sitemap: s.defaulted(sitemapMapRequestSchema, SitemapMapRequest.Include),
  includeSubdomains: s.defaulted(s.boolean(), true),
  ignoreQueryParameters: s.defaulted(s.boolean(), true),
  ignoreCache: s.defaulted(s.boolean(), false),
  limit: s.defaulted(s.int(), 5000),
  timeout: s.optional(s.int()),
  location: s.optional(s.lazy(() => locationInternalSchema)),
  auditMetadata: s.optional(s.lazy(() => auditMetadataInternalSchema)),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideInternalSchema)),
};

export const mapRequestInternalSchema: Schema<MapRequest> = s.object<MapRequest>(mapRequestProperties, {
  additionalProperties: s.json(),
});

export const mapRequestSchema: Schema<MapRequest> = s.lazySchema(() =>
  s.object<MapRequest>(
    {
      ...mapRequestProperties,
      url: s.string().check(s.url()),
      limit: s.defaulted(s.int().check(s.lte(100000)), 5000),
      location: s.optional(s.lazy(() => locationSchema)),
      auditMetadata: s.optional(s.lazy(() => auditMetadataSchema)),
      threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
