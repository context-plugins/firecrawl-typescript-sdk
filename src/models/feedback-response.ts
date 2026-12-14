import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeedbackResponse = {
  success: boolean;
  feedbackId: string;
  creditsRefunded: number;
  alreadySubmitted?: boolean;
  dailyCapReached?: boolean;
  creditsRefundedToday?: number;
  dailyRefundCap?: number;
  warning?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feedbackResponseSchema: Schema<FeedbackResponse> = s.object<FeedbackResponse>(
  {
    success: s.boolean(),
    feedbackId: s.string(),
    creditsRefunded: s.float64(),
    alreadySubmitted: s.optional(s.boolean()),
    dailyCapReached: s.optional(s.boolean()),
    creditsRefundedToday: s.optional(s.float64()),
    dailyRefundCap: s.optional(s.float64()),
    warning: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
