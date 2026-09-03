import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { failurePolicy1Schema, type FailurePolicy1 } from "./failure-policy1.js";
import { mode6Schema, type Mode6 } from "./mode6.js";

export type TeamThreatProtectionRequest = {
  mode: Mode6;
  riskScoreThreshold?: number;
  blacklist?: string[];
  whitelist?: string[];
  blockedTlds?: string[];
  failurePolicy?: FailurePolicy1;
  allowRequestOverrides?: boolean;
};

export const teamThreatProtectionRequestSchema: Schema<TeamThreatProtectionRequest> =
  s.object<TeamThreatProtectionRequest>({
    mode: mode6Schema,
    riskScoreThreshold: s.optional(s.number()),
    blacklist: s.optional(s.array(s.string())),
    whitelist: s.optional(s.array(s.string())),
    blockedTlds: s.optional(s.array(s.string())),
    failurePolicy: s.optional(s.lazy(() => failurePolicy1Schema)),
    allowRequestOverrides: s.optional(s.boolean()),
  });
