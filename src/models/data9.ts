import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { failurePolicy1Schema, type FailurePolicy1 } from "./failure-policy1.js";
import { mode6Schema, type Mode6 } from "./mode6.js";

export type Data9 = {
  /**
   * Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2
   * credits per URL scanned).
   */
  mode?: Mode6;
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
  failurePolicy?: FailurePolicy1;
  /**
   * Whether individual requests may pass a `threatProtection` object. When false, such requests are
   * rejected with 403.
   */
  allowRequestOverrides?: boolean;
  /** Whether the organization has saved a policy (vs. serving defaults). */
  configured?: boolean;
  updatedAt?: Date | null;
};

export const data9Schema: Schema<Data9> = s.object<Data9>({
  mode: s.optional(s.lazy(() => mode6Schema)),
  riskScoreThreshold: s.optional(s.int()),
  blacklist: s.optional(s.array(s.string())),
  whitelist: s.optional(s.array(s.string())),
  blockedTlds: s.optional(s.array(s.string())),
  failurePolicy: s.optional(s.lazy(() => failurePolicy1Schema)),
  allowRequestOverrides: s.optional(s.boolean()),
  configured: s.optional(s.boolean()),
  updatedAt: s.optionalNullable(s.dateTime()),
});
