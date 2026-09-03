import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { failurePolicySchema, type FailurePolicy } from "./failure-policy.js";
import { mode3Schema, type Mode3 } from "./mode3.js";

export type ThreatProtectionOverride = {
  mode?: Mode3;
  riskScoreThreshold?: number;
  blacklist?: string[];
  whitelist?: string[];
  blockedTlds?: string[];
  failurePolicy?: FailurePolicy;
};

export const threatProtectionOverrideSchema: Schema<ThreatProtectionOverride> =
  s.object<ThreatProtectionOverride>({
    mode: s.optional(s.lazy(() => mode3Schema)),
    riskScoreThreshold: s.optional(s.number()),
    blacklist: s.optional(s.array(s.string())),
    whitelist: s.optional(s.array(s.string())),
    blockedTlds: s.optional(s.array(s.string())),
    failurePolicy: s.optional(s.lazy(() => failurePolicySchema)),
  });
