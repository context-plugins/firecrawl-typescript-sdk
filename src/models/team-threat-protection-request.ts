import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failurePolicyVariantJahuaqSchema,
  type FailurePolicyVariantJahuaq,
} from "./failure-policy-variant-jahuaq.js";
import { modeOffSchema, type ModeOff } from "./mode-off.js";

export type TeamThreatProtectionRequest = {
  /**
   * Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2
   * credits per URL scanned).
   */
  mode: ModeOff;
  /**
   * Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.
   */
  riskScoreThreshold?: number;
  /** Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call. */
  blacklist?: string[];
  /** Exact domains or globs always allowed. Wins over every other rule. */
  whitelist?: string[];
  /** Top-level domains to block outright, lowercase without a leading dot. */
  blockedTlds?: string[];
  /** Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows. */
  failurePolicy?: FailurePolicyVariantJahuaq;
  /**
   * Whether individual requests may pass a `threatProtection` object. When false, such requests are
   * rejected with 403.
   */
  allowRequestOverrides?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const teamThreatProtectionRequestProperties: s.Shape<TeamThreatProtectionRequest> = {
  mode: modeOffSchema,
  riskScoreThreshold: s.optional(s.int()),
  blacklist: s.optional(s.array(s.string())),
  whitelist: s.optional(s.array(s.string())),
  blockedTlds: s.optional(s.array(s.string())),
  failurePolicy: s.optional(s.lazy(() => failurePolicyVariantJahuaqSchema)),
  allowRequestOverrides: s.optional(s.boolean()),
};

export const teamThreatProtectionRequestInternalSchema: Schema<TeamThreatProtectionRequest> =
  s.object<TeamThreatProtectionRequest>(teamThreatProtectionRequestProperties, {
    additionalProperties: s.json(),
  });

export const teamThreatProtectionRequestSchema: Schema<TeamThreatProtectionRequest> = s.lazySchema(() =>
  s.object<TeamThreatProtectionRequest>(
    {
      ...teamThreatProtectionRequestProperties,
      riskScoreThreshold: s.optional(s.int().check(s.gte(0), s.lte(100))),
    },
    { additionalProperties: s.json() },
  ),
);
