import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditMetadataSchema, type AuditMetadata } from "./audit-metadata.js";
import { locationSchema, type Location } from "./location.js";
import { sitemap2Schema, type Sitemap2 } from "./sitemap2.js";
import {
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";

export type MapRequest = {
  url: string;
  search?: string;
  sitemap?: Sitemap2;
  includeSubdomains?: boolean;
  ignoreQueryParameters?: boolean;
  ignoreCache?: boolean;
  limit?: number;
  timeout?: number;
  location?: Location;
  auditMetadata?: AuditMetadata;
  threatProtection?: ThreatProtectionOverride;
};

export const mapRequestSchema: Schema<MapRequest> = s.object<MapRequest>({
  url: s.string(),
  search: s.optional(s.string()),
  sitemap: s.optional(s.lazy(() => sitemap2Schema)),
  includeSubdomains: s.optional(s.boolean()),
  ignoreQueryParameters: s.optional(s.boolean()),
  ignoreCache: s.optional(s.boolean()),
  limit: s.optional(s.number()),
  timeout: s.optional(s.number()),
  location: s.optional(s.lazy(() => locationSchema)),
  auditMetadata: s.optional(s.lazy(() => auditMetadataSchema)),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
});
