import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import {
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";

export type ExtractRequest = {
  urls: string[];
  /** Prompt to guide the extraction process */
  prompt?: string;
  /**
   * Schema to define the structure of the extracted data. Must conform to [JSON
   * Schema](https://json-schema.org/).
   */
  schema?: Record<string, unknown>;
  /** When true, the extraction will use web search to find additional data @default false */
  enableWebSearch?: boolean;
  /** When true, sitemap.xml files will be ignored during website scanning @default false */
  ignoreSitemap?: boolean;
  /** When true, subdomains of the provided URLs will also be scanned @default true */
  includeSubdomains?: boolean;
  /**
   * When true, the sources used to extract the data will be included in the response as `sources`
   * key
   *
   * @default false
   */
  showSources?: boolean;
  scrapeOptions?: ScrapeOptions;
  /**
   * If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing
   * the entire request, an extract using the remaining valid URLs will be performed, and the
   * invalid URLs will be returned in the invalidURLs field of the response.
   *
   * @default true
   */
  ignoreInvalidUrLs?: boolean;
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
};

export const extractRequestSchema: Schema<ExtractRequest> = s.object<ExtractRequest>({
  urls: s.array(s.string()),
  prompt: s.optional(s.string()),
  schema: s.optional(s.record(s.string(), s.unknown())),
  enableWebSearch: s.defaulted(s.boolean(), false),
  ignoreSitemap: s.defaulted(s.boolean(), false),
  includeSubdomains: s.defaulted(s.boolean(), true),
  showSources: s.defaulted(s.boolean(), false),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
  ignoreInvalidUrLs: s.defaulted(s.boolean(), true),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
  _keysMap: {
    ignoreInvalidUrLs: "ignoreInvalidURLs",
  },
});
