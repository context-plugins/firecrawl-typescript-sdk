import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ModelAgentResponse, modelAgentResponseSchema } from "./model-agent-response.js";
import { statusAgentResponseSchema, type StatusAgentResponse } from "./status-agent-response.js";

export type AgentResponseGetAgentStatus = {
  success?: boolean;
  status?: StatusAgentResponse;
  /** The extracted data (only present when status is completed) */
  data?: Record<string, unknown>;
  /** Model preset used for the agent run @default ModelAgentResponse.Spark1Pro */
  model?: ModelAgentResponse;
  /** Error message (only present when status is failed) */
  error?: string;
  expiresAt?: Date;
  creditsUsed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentResponseGetAgentStatusSchema: Schema<AgentResponseGetAgentStatus> =
  s.object<AgentResponseGetAgentStatus>(
    {
      success: s.optional(s.boolean()),
      status: s.optional(s.lazy(() => statusAgentResponseSchema)),
      data: s.optional(s.record(s.string(), s.unknown())),
      model: s.defaulted(modelAgentResponseSchema, ModelAgentResponse.Spark1Pro),
      error: s.optional(s.string()),
      expiresAt: s.optional(s.dateTime()),
      creditsUsed: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
