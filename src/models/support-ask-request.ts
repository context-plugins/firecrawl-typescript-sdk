import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SupportAskRequest = {
  /** Question or issue for the support agent to diagnose. */
  question: string;
  /** Optional context about what the end user is trying to accomplish. */
  rationale?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportAskRequestSchema: Schema<SupportAskRequest> = s.object<SupportAskRequest>(
  {
    question: s.string(),
    rationale: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
