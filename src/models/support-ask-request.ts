import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type SupportAskRequest = {
  question: string;
  rationale?: string;
};

export const supportAskRequestSchema: Schema<SupportAskRequest> = s.object<SupportAskRequest>({
  question: s.string(),
  rationale: s.optional(s.string()),
});
