import { s, type Schema } from "../core/index.js";

export type Usage = {
  inputTokens?: number;
  outputTokens?: number;
  totalTokens?: number;
};

export const usageSchema: Schema<Usage> = s.object<Usage>({
  inputTokens: s.optional(s.number()),
  outputTokens: s.optional(s.number()),
  totalTokens: s.optional(s.number()),
});
