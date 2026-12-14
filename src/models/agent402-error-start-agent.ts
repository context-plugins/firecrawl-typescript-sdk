import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Agent402ErrorStartAgent = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agent402ErrorStartAgentSchema: Schema<Agent402ErrorStartAgent> =
  s.object<Agent402ErrorStartAgent>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
