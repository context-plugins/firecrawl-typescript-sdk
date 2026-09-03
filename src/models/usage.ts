import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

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
