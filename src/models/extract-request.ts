import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import {
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";

export type ExtractRequest = {
  urls: string[];
  prompt?: string;
  schema?: Record<string, unknown>;
  enableWebSearch?: boolean;
  ignoreSitemap?: boolean;
  includeSubdomains?: boolean;
  showSources?: boolean;
  scrapeOptions?: ScrapeOptions;
  ignoreInvalidUrLs?: boolean;
  threatProtection?: ThreatProtectionOverride;
};

export const extractRequestSchema: Schema<ExtractRequest> = s.object<ExtractRequest>({
  urls: s.array(s.string()),
  prompt: s.optional(s.string()),
  schema: s.optional(s.record(s.string(), s.unknown())),
  enableWebSearch: s.optional(s.boolean()),
  ignoreSitemap: s.optional(s.boolean()),
  includeSubdomains: s.optional(s.boolean()),
  showSources: s.optional(s.boolean()),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
  ignoreInvalidUrLs: s.optional(s.boolean()),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
  _keysMap: {
    ignoreInvalidUrLs: "ignoreInvalidURLs",
  },
});
