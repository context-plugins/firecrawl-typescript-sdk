import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { Model1, model1Schema } from "./model1.js";
import { status9Schema, type Status9 } from "./status9.js";

export type AgentResponse1 = {
  success?: boolean;
  status?: Status9;
  /** The extracted data (only present when status is completed) */
  data?: Record<string, unknown>;
  /** Model preset used for the agent run @default Model1.Spark1Pro */
  model?: Model1;
  /** Error message (only present when status is failed) */
  error?: string;
  expiresAt?: Date;
  creditsUsed?: number;
};

export const agentResponse1Schema: Schema<AgentResponse1> = s.object<AgentResponse1>({
  success: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => status9Schema)),
  data: s.optional(s.record(s.string(), s.unknown())),
  model: s.defaulted(model1Schema, Model1.Spark1Pro),
  error: s.optional(s.string()),
  expiresAt: s.optional(s.dateTime()),
  creditsUsed: s.optional(s.float64()),
});
