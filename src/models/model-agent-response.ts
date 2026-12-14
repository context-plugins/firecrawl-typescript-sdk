import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Model preset used for the agent run */
export const ModelAgentResponse = {
  Spark1Pro: "spark-1-pro",
  Spark1Mini: "spark-1-mini",
} as const;
export type ModelAgentResponse = (typeof ModelAgentResponse)[keyof typeof ModelAgentResponse] | (string & {});

export const modelAgentResponseSchema: EnumSchema<ModelAgentResponse> =
  s.enumOf<ModelAgentResponse>(ModelAgentResponse);
