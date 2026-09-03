import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type FeedbackErrorResponse = {
  success: boolean;
  error: string;
  feedbackErrorCode?: string;
  details?: Record<string, unknown>[];
};

export const feedbackErrorResponseSchema: Schema<FeedbackErrorResponse> = s.object<FeedbackErrorResponse>({
  success: s.boolean(),
  error: s.string(),
  feedbackErrorCode: s.optional(s.string()),
  details: s.optional(s.array(s.record(s.string(), s.unknown()))),
});
