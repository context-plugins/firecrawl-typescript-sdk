import { s, type Schema } from "../core/index.js";

export type SupportAskRequest = {
  question: string;
  rationale?: string;
};

export const supportAskRequestSchema: Schema<SupportAskRequest> = s.object<SupportAskRequest>({
  question: s.string(),
  rationale: s.optional(s.string()),
});
