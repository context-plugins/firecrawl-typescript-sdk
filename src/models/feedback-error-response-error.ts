import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type FeedbackErrorResponseError = {
  success: boolean;
  error: string;
  feedbackErrorCode?: string;
  details?: Record<string, unknown>[];
};

export const feedbackErrorResponseErrorSchema: Schema<FeedbackErrorResponseError> =
  s.object<FeedbackErrorResponseError>({
    success: s.boolean(),
    error: s.string(),
    feedbackErrorCode: s.optional(s.string()),
    details: s.optional(s.array(s.record(s.string(), s.unknown()))),
  });
