import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeedbackErrorResponseError = {
  success: boolean;
  error: string;
  feedbackErrorCode?: string;
  details?: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feedbackErrorResponseErrorSchema: Schema<FeedbackErrorResponseError> =
  s.object<FeedbackErrorResponseError>(
    {
      success: s.boolean(),
      error: s.string(),
      feedbackErrorCode: s.optional(s.string()),
      details: s.optional(s.array(s.record(s.string(), s.unknown()))),
    },
    { additionalProperties: s.json() },
  );
