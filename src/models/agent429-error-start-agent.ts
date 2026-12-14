import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Agent429ErrorStartAgent = {
  error?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agent429ErrorStartAgentSchema: Schema<Agent429ErrorStartAgent> =
  s.object<Agent429ErrorStartAgent>(
    {
      error: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
