import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { auditMetadataSchema, type AuditMetadata } from "./audit-metadata.js";
import { Model, modelSchema } from "./model.js";
import {
  threatProtectionOverrideSchema,
  type ThreatProtectionOverride,
} from "./threat-protection-override.js";

export type AgentRequest = {
  /** Optional list of URLs to constrain the agent to */
  urls?: string[];
  /** The prompt describing what data to extract */
  prompt: string;
  /** Optional JSON schema to structure the extracted data */
  schema?: Record<string, unknown>;
  /**
   * Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500
   * are always billed as paid requests.
   */
  maxCredits?: number;
  /** If true, agent will only visit URLs provided in the urls array */
  strictConstrainToUrLs?: boolean;
  /**
   * The model to use for the agent task. spark-1-mini (default) is 60% cheaper, spark-1-pro offers
   * higher accuracy for complex tasks
   *
   * @default Model.Spark1Mini
   */
  model?: Model;
  /**
   * User attribution included with SIEM logging events when SIEM Logging is enabled for the
   * organization.
   */
  auditMetadata?: AuditMetadata;
  /**
   * Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection)
   * override. Fields you provide replace the corresponding fields of your organization's policy for
   * this request only; omitted fields keep their organization-level values. Requires Threat
   * Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected
   * with a 403. If your organization has disabled request overrides, any request that includes this
   * object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not
   * be set to `off`.
   */
  threatProtection?: ThreatProtectionOverride;
};

export const agentRequestSchema: Schema<AgentRequest> = s.object<AgentRequest>({
  urls: s.optional(s.array(s.string())),
  prompt: s.string(),
  schema: s.optional(s.record(s.string(), s.unknown())),
  maxCredits: s.optional(s.float64()),
  strictConstrainToUrLs: s.optional(s.boolean()),
  model: s.defaulted(modelSchema, Model.Spark1Mini),
  auditMetadata: s.optional(s.lazy(() => auditMetadataSchema)),
  threatProtection: s.optional(s.lazy(() => threatProtectionOverrideSchema)),
  _keysMap: {
    strictConstrainToUrLs: "strictConstrainToURLs",
  },
});
