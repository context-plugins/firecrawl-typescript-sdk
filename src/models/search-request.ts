import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { enterpriseSchema, type Enterprise } from "./enterprise.js";
import { scrapeOptionsSchema, type ScrapeOptions } from "./scrape-options.js";
import {
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";
import { categorySchema, type Category } from "./unions/category.js";
import { source1Schema, type Source1 } from "./unions/source1.js";

export type SearchRequest = {
  query: string;
  limit?: number;
  sources?: Source1[];
  categories?: Category[];
  includeDomains?: string[];
  excludeDomains?: string[];
  tbs?: string;
  location?: string;
  country?: string;
  safe?: boolean;
  timeout?: number;
  ignoreInvalidUrLs?: boolean;
  highlights?: boolean;
  enterprise?: Enterprise[];
  scrapeOptions?: ScrapeOptions;
  threatProtection?: ThreatProtectionOverride;
};

export const searchRequestSchema: Schema<SearchRequest> = s.object<SearchRequest>({
  query: s.string(),
  limit: s.optional(s.number()),
  sources: s.optional(s.array(s.lazy(() => source1Schema))),
  categories: s.optional(s.array(s.lazy(() => categorySchema))),
  includeDomains: s.optional(s.array(s.string())),
  excludeDomains: s.optional(s.array(s.string())),
  tbs: s.optional(s.string()),
  location: s.optional(s.string()),
  country: s.optional(s.string()),
  safe: s.optional(s.boolean()),
  timeout: s.optional(s.number()),
  ignoreInvalidUrLs: s.optional(s.boolean()),
  highlights: s.optional(s.boolean()),
  enterprise: s.optional(s.array(s.lazy(() => enterpriseSchema))),
  scrapeOptions: s.optional(s.lazy(() => scrapeOptionsSchema)),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
  _keysMap: {
    ignoreInvalidUrLs: "ignoreInvalidURLs",
  },
});
