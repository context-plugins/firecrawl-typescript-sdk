import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditMetadataSchema, type AuditMetadata } from "./audit-metadata.js";
import { modelSchema, type Model } from "./model.js";
import {
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";

export type AgentRequest = {
  urls?: string[];
  prompt: string;
  schema?: Record<string, unknown>;
  maxCredits?: number;
  strictConstrainToUrLs?: boolean;
  model?: Model;
  auditMetadata?: AuditMetadata;
  threatProtection?: ThreatProtectionOverride;
};

export const agentRequestSchema: Schema<AgentRequest> = s.object<AgentRequest>({
  urls: s.optional(s.array(s.string())),
  prompt: s.string(),
  schema: s.optional(s.record(s.string(), s.unknown())),
  maxCredits: s.optional(s.number()),
  strictConstrainToUrLs: s.optional(s.boolean()),
  model: s.optional(s.lazy(() => modelSchema)),
  auditMetadata: s.optional(s.lazy(() => auditMetadataSchema)),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
  _keysMap: {
    strictConstrainToUrLs: "strictConstrainToURLs",
  },
});
