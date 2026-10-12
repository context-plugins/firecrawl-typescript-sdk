import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditMetadataSchema, type AuditMetadata } from "./audit-metadata.js";
import { parser1Schema, type Parser1 } from "./parser1.js";
import { proxy1Schema, type Proxy1 } from "./proxy1.js";
import { parseFormatSchema, type ParseFormat } from "./unions/parse-format.js";
import { redactPiiSchema, type RedactPii } from "./unions/redact-pii.js";

/** Optional parse options sent as JSON in the multipart `options` field. */
export type ParseOptions = {
  /**
   * Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking
   * are not supported.
   */
  formats?: ParseFormat[];
  /**
   * Only return the main content of the page excluding headers, navs, footers, etc.
   *
   * @default true
   */
  onlyMainContent?: boolean;
  /** Tags to include in the output. */
  includeTags?: string[];
  /** Tags to exclude from the output. */
  excludeTags?: string[];
  /** Headers to send when additional network requests are required. */
  headers?: Record<string, unknown>;
  /**
   * Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300
   * seconds).
   *
   * @default 30000
   */
  timeout?: number;
  /** Controls file parser behavior when relevant (for example PDF parser mode). */
  parsers?: Parser1[];
  /** Skip TLS certificate verification when making requests. @default true */
  skipTlsVerification?: boolean;
  /** Remove base64-encoded images from output and keep alt text placeholders. @default true */
  removeBase64Images?: boolean;
  /** Enable ad and cookie popup blocking. @default true */
  blockAds?: boolean;
  /**
   * Redact personally identifiable information from returned markdown. Pass `true` to use defaults,
   * or an object to tune mode, entities, and replacement style.
   */
  redactPii?: RedactPii;
  /** Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`. */
  proxy?: Proxy1;
  /** Origin identifier for analytics and logging. @default "api" */
  origin?: string;
  /** Optional integration identifier. */
  integration?: string | null;
  /**
   * User attribution included with SIEM logging events when SIEM Logging is enabled for the
   * organization.
   */
  auditMetadata?: AuditMetadata;
  /**
   * If true, this will enable zero data retention for this parse. To enable this feature, please
   * contact help@firecrawl.dev
   *
   * @default false
   */
  zeroDataRetention?: boolean;
};

export const parseOptionsSchema: Schema<ParseOptions> = s.object<ParseOptions>({
  formats: s.optional(s.array(s.lazy(() => parseFormatSchema))),
  onlyMainContent: s.defaulted(s.boolean(), true),
  includeTags: s.optional(s.array(s.string())),
  excludeTags: s.optional(s.array(s.string())),
  headers: s.optional(s.record(s.string(), s.unknown())),
  timeout: s.defaulted(s.int(), 30000),
  parsers: s.optional(s.array(s.lazy(() => parser1Schema))),
  skipTlsVerification: s.defaulted(s.boolean(), true),
  removeBase64Images: s.defaulted(s.boolean(), true),
  blockAds: s.defaulted(s.boolean(), true),
  redactPii: s.optional(s.lazy(() => redactPiiSchema)),
  proxy: s.optional(s.lazy(() => proxy1Schema)),
  origin: s.defaulted(s.string(), "api"),
  integration: s.optionalNullable(s.string()),
  auditMetadata: s.optional(s.lazy(() => auditMetadataSchema)),
  zeroDataRetention: s.defaulted(s.boolean(), false),
  _keysMap: {
    redactPii: "redactPII",
  },
});
