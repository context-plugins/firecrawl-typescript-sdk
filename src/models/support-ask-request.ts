import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type SupportAskRequest = {
  /** Question or issue for the support agent to diagnose. */
  question: string;
  /** Optional context about what the end user is trying to accomplish. */
  rationale?: string;
};

export const supportAskRequestSchema: Schema<SupportAskRequest> = s.object<SupportAskRequest>({
  question: s.string(),
  rationale: s.optional(s.string()),
});
