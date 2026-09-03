import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type FeedbackResponse = {
  success: boolean;
  feedbackId: string;
  creditsRefunded: number;
  alreadySubmitted?: boolean;
  dailyCapReached?: boolean;
  creditsRefundedToday?: number;
  dailyRefundCap?: number;
  warning?: string;
};

export const feedbackResponseSchema: Schema<FeedbackResponse> = s.object<FeedbackResponse>({
  success: s.boolean(),
  feedbackId: s.string(),
  creditsRefunded: s.number(),
  alreadySubmitted: s.optional(s.boolean()),
  dailyCapReached: s.optional(s.boolean()),
  creditsRefundedToday: s.optional(s.number()),
  dailyRefundCap: s.optional(s.number()),
  warning: s.optional(s.string()),
});
