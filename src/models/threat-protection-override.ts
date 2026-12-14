import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failurePolicySchema, type FailurePolicy } from "./failure-policy.js";
import {
  modeThreatProtectionOverrideSchema,
  type ModeThreatProtectionOverride,
} from "./mode-threat-protection-override.js";

/**
 * Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection) override.
 * Fields you provide replace the corresponding fields of your organization's policy for this
 * request only; omitted fields keep their organization-level values. Requires Threat Protection to
 * be enabled for your team (enterprise feature) — otherwise the request is rejected with a 403. If
 * your organization has disabled request overrides, any request that includes this object is
 * rejected with a 403. If Threat Protection is enforced for your team, `mode` may not be set to
 * `off`.
 */
export type ThreatProtectionOverride = {
  /**
   * URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits
   * per URL scanned).
   */
  mode?: ModeThreatProtectionOverride;
  /**
   * Normalized risk score (0–100) at or above which a classifier verdict blocks the URL. Lower is
   * stricter.
   */
  riskScoreThreshold?: number;
  /**
   * Domains to always block, as plain domains (`example.com`) or wildcard globs (`*.example.com`).
   * No protocol, path, or port.
   */
  blacklist?: string[];
  /** Domains to always allow, as plain domains or wildcard globs. Wins over every other rule. */
  whitelist?: string[];
  /** Top-level domains to block outright, lowercase without the leading dot (e.g. `zip`). */
  blockedTlds?: string[];
  /**
   * What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it.
   */
  failurePolicy?: FailurePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const threatProtectionOverrideProperties: s.Shape<ThreatProtectionOverride> = {
  mode: s.optional(s.lazy(() => modeThreatProtectionOverrideSchema)),
  riskScoreThreshold: s.optional(s.int()),
  blacklist: s.optional(s.array(s.string())),
  whitelist: s.optional(s.array(s.string())),
  blockedTlds: s.optional(s.array(s.string())),
  failurePolicy: s.optional(s.lazy(() => failurePolicySchema)),
};

export const threatProtectionOverrideInternalSchema: Schema<ThreatProtectionOverride> =
  s.object<ThreatProtectionOverride>(threatProtectionOverrideProperties, { additionalProperties: s.json() });

export const threatProtectionOverrideSchema: Schema<ThreatProtectionOverride> = s.lazySchema(() =>
  s.object<ThreatProtectionOverride>(
    {
      ...threatProtectionOverrideProperties,
      riskScoreThreshold: s.optional(s.int().check(s.gte(0), s.lte(100))),
      blacklist: s.optional(s.array(s.string()).check(s.maxLength(1000))),
      whitelist: s.optional(s.array(s.string()).check(s.maxLength(1000))),
      blockedTlds: s.optional(s.array(s.string()).check(s.maxLength(1000))),
    },
    { additionalProperties: s.json() },
  ),
);
