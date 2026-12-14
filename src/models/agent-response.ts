import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentResponse = {
  success?: boolean;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentResponseSchema: Schema<AgentResponse> = s.object<AgentResponse>(
  {
    success: s.optional(s.boolean()),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
