import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditMetadataSchema, type AuditMetadata } from "./audit-metadata.js";
import { locationSchema, type Location } from "./location.js";
import { parserSchema, type Parser } from "./parser.js";
import { profileSchema, type Profile } from "./profile.js";
import { proxySchema, type Proxy } from "./proxy.js";
import {
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";
import { actionSchema, type Action } from "./unions/action.js";
import { format1Schema, type Format1 } from "./unions/format1.js";
import { redactPiiSchema, type RedactPii } from "./unions/redact-pii.js";
import { webhookSchema, type Webhook } from "./webhook.js";

export type BatchScrapeRequest = {
  urls: string[];
  webhook?: Webhook;
  maxConcurrency?: number;
  ignoreInvalidUrLs?: boolean;
  formats?: Format1[];
  onlyMainContent?: boolean;
  onlyCleanContent?: boolean;
  includeTags?: string[];
  excludeTags?: string[];
  maxAge?: number;
  minAge?: number;
  headers?: Record<string, unknown>;
  waitFor?: number;
  mobile?: boolean;
  skipTlsVerification?: boolean;
  timeout?: number;
  parsers?: Parser[];
  actions?: Action[];
  location?: Location;
  removeBase64Images?: boolean;
  blockAds?: boolean;
  proxy?: Proxy;
  storeInCache?: boolean;
  lockdown?: boolean;
  redactPii?: RedactPii;
  profile?: Profile;
  threatProtection?: ThreatProtectionOverride;
  auditMetadata?: AuditMetadata;
  zeroDataRetention?: boolean;
};

export const batchScrapeRequestSchema: Schema<BatchScrapeRequest> = s.object<BatchScrapeRequest>({
  urls: s.array(s.string()),
  webhook: s.optional(s.lazy(() => webhookSchema)),
  maxConcurrency: s.optional(s.number()),
  ignoreInvalidUrLs: s.optional(s.boolean()),
  formats: s.optional(s.array(s.lazy(() => format1Schema))),
  onlyMainContent: s.optional(s.boolean()),
  onlyCleanContent: s.optional(s.boolean()),
  includeTags: s.optional(s.array(s.string())),
  excludeTags: s.optional(s.array(s.string())),
  maxAge: s.optional(s.number()),
  minAge: s.optional(s.number()),
  headers: s.optional(s.record(s.string(), s.unknown())),
  waitFor: s.optional(s.number()),
  mobile: s.optional(s.boolean()),
  skipTlsVerification: s.optional(s.boolean()),
  timeout: s.optional(s.number()),
  parsers: s.optional(s.array(s.lazy(() => parserSchema))),
  actions: s.optional(s.array(s.lazy(() => actionSchema))),
  location: s.optional(s.lazy(() => locationSchema)),
  removeBase64Images: s.optional(s.boolean()),
  blockAds: s.optional(s.boolean()),
  proxy: s.optional(s.lazy(() => proxySchema)),
  storeInCache: s.optional(s.boolean()),
  lockdown: s.optional(s.boolean()),
  redactPii: s.optional(s.lazy(() => redactPiiSchema)),
  profile: s.optional(s.lazy(() => profileSchema)),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
  auditMetadata: s.optional(s.lazy(() => auditMetadataSchema)),
  zeroDataRetention: s.optional(s.boolean()),
  _keysMap: {
    ignoreInvalidUrLs: "ignoreInvalidURLs",
    redactPii: "redactPII",
  },
});
