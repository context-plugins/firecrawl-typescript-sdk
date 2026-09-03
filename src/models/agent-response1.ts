import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { model1Schema, type Model1 } from "./model1.js";
import { status9Schema, type Status9 } from "./status9.js";

export type AgentResponse1 = {
  success?: boolean;
  status?: Status9;
  data?: Record<string, unknown>;
  model?: Model1;
  error?: string;
  expiresAt?: Date;
  creditsUsed?: number;
};

export const agentResponse1Schema: Schema<AgentResponse1> = s.object<AgentResponse1>({
  success: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => status9Schema)),
  data: s.optional(s.record(s.string(), s.unknown())),
  model: s.optional(s.lazy(() => model1Schema)),
  error: s.optional(s.string()),
  expiresAt: s.optional(s.dateTime()),
  creditsUsed: s.optional(s.number()),
});
