import { s, type Schema } from "../core/index.js";

export type AgentResponse = {
  success?: boolean;
  id?: string;
};

export const agentResponseSchema: Schema<AgentResponse> = s.object<AgentResponse>({
  success: s.optional(s.boolean()),
  id: s.optional(s.string()),
});
