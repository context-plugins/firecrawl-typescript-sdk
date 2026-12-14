import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAgentResponse = {
  Processing: "processing",
  Completed: "completed",
  Failed: "failed",
} as const;
export type StatusAgentResponse =
  | (typeof StatusAgentResponse)[keyof typeof StatusAgentResponse]
  | (string & {});

export const statusAgentResponseSchema: EnumSchema<StatusAgentResponse> =
  s.enumOf<StatusAgentResponse>(StatusAgentResponse);
