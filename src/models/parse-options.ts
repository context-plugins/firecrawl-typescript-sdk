import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditMetadataSchema, type AuditMetadata } from "./audit-metadata.js";
import { parser1Schema, type Parser1 } from "./parser1.js";
import { proxy1Schema, type Proxy1 } from "./proxy1.js";
import { parseFormatSchema, type ParseFormat } from "./unions/parse-format.js";
import { redactPiiSchema, type RedactPii } from "./unions/redact-pii.js";

export type ParseOptions = {
  formats?: ParseFormat[];
  onlyMainContent?: boolean;
  includeTags?: string[];
  excludeTags?: string[];
  headers?: Record<string, unknown>;
  timeout?: number;
  parsers?: Parser1[];
  skipTlsVerification?: boolean;
  removeBase64Images?: boolean;
  blockAds?: boolean;
  redactPii?: RedactPii;
  proxy?: Proxy1;
  origin?: string;
  integration?: string | null;
  auditMetadata?: AuditMetadata;
  zeroDataRetention?: boolean;
};

export const parseOptionsSchema: Schema<ParseOptions> = s.object<ParseOptions>({
  formats: s.optional(s.array(s.lazy(() => parseFormatSchema))),
  onlyMainContent: s.optional(s.boolean()),
  includeTags: s.optional(s.array(s.string())),
  excludeTags: s.optional(s.array(s.string())),
  headers: s.optional(s.record(s.string(), s.unknown())),
  timeout: s.optional(s.number()),
  parsers: s.optional(s.array(s.lazy(() => parser1Schema))),
  skipTlsVerification: s.optional(s.boolean()),
  removeBase64Images: s.optional(s.boolean()),
  blockAds: s.optional(s.boolean()),
  redactPii: s.optional(s.lazy(() => redactPiiSchema)),
  proxy: s.optional(s.lazy(() => proxy1Schema)),
  origin: s.optional(s.string()),
  integration: s.optionalNullable(s.string()),
  auditMetadata: s.optional(s.lazy(() => auditMetadataSchema)),
  zeroDataRetention: s.optional(s.boolean()),
  _keysMap: {
    redactPii: "redactPII",
  },
});
