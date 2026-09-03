import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AgentResponse = {
  success?: boolean;
  id?: string;
};

export const agentResponseSchema: Schema<AgentResponse> = s.object<AgentResponse>({
  success: s.optional(s.boolean()),
  id: s.optional(s.string()),
});
